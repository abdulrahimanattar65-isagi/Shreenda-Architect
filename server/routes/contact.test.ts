import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactHandler } from "./contact";

const { sendMail, createTransport } = vi.hoisted(() => ({ sendMail: vi.fn(), createTransport: vi.fn() }));
vi.mock("nodemailer", () => ({ default: { createTransport } }));

const enquiry = { firstName: "Test", lastName: "Visitor", email: "visitor@example.com", phone: "8951927172", message: "Test enquiry from the contact form." };
const fetchMock = vi.fn();

async function submit(body: unknown = enquiry) {
  const result = { code: 200, body: undefined as any };
  const response = {
    status(code: number) { result.code = code; return this; },
    json(body: unknown) { result.body = body; return this; },
  };
  await contactHandler({ body } as Parameters<typeof contactHandler>[0], response as unknown as Parameters<typeof contactHandler>[1], vi.fn());
  return result;
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("EMAIL_USER", "sender@example.com");
  vi.stubEnv("EMAIL_PASS", "test-password");
  vi.stubEnv("TWILIO_ACCOUNT_SID", "");
  vi.stubEnv("TWILIO_AUTH_TOKEN", "");
  vi.stubEnv("TWILIO_WHATSAPP_FROM", "");
  vi.stubEnv("CONTACT_TO_EMAIL", "");
  vi.stubEnv("CONTACT_WHATSAPP_TO", "");
  vi.stubGlobal("fetch", fetchMock);
  createTransport.mockReturnValue({ sendMail });
  sendMail.mockResolvedValue({ accepted: ["abdulrahimanattar65@gmail.com"] });
});

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("contact notifications", () => {
  it("rejects invalid input before sending email", async () => {
    const response = await submit({ ...enquiry, email: "invalid" });
    expect(response.code).toBe(400);
    expect(createTransport).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["EMAIL_USER", "EMAIL_PASS"])("does not send when %s is missing", async (key) => {
    vi.stubEnv(key, "");
    expect((await submit()).code).toBe(503);
    expect(sendMail).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends only email without WhatsApp credentials", async () => {
    const response = await submit();
    expect(response.code).toBe(200);
    expect(response.body).toMatchObject({ success: true, delivery: { email: true } });
    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ to: "abdulrahimanattar65@gmail.com", replyTo: enquiry.email, text: expect.stringContaining(enquiry.message) }));
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports failure when the email is rejected", async () => {
    sendMail.mockResolvedValue({ accepted: [] });
    const response = await submit();
    expect(response.code).toBe(502);
    expect(response.body).toMatchObject({ success: false, delivery: { email: false } });
  });

  it("reports failure when SMTP is unavailable", async () => {
    sendMail.mockRejectedValue(new Error("SMTP unavailable"));
    const response = await submit();
    expect(response.code).toBe(502);
    expect(response.body.success).toBe(false);
  });

  it("keeps the complete enquiry in email", async () => {
    const message = "A".repeat(4000);
    await submit({ ...enquiry, message });
    expect(sendMail.mock.calls[0][0].text).toContain(message);
  });

  it("allows the email recipient to be replaced through server configuration", async () => {
    vi.stubEnv("CONTACT_TO_EMAIL", "production@example.com");
    await submit();
    expect(sendMail.mock.calls[0][0].to).toBe("production@example.com");
  });
});
