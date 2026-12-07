import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import ts from "typescript";

const root = process.cwd();
const slash = value => value.replaceAll("\\", "/");
function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) return [];
    return entry.isDirectory() ? walk(file) : [{ path: slash(path.relative(root, file)), bytes: fs.statSync(file).size }];
  });
}
const source = ["client", "server", "shared", "netlify"].flatMap(walk);
const configs = fs.readdirSync(root).filter(file => /\.(?:ts|js|mjs|html|json|toml)$/.test(file) && !file.includes("lock"));
const sourceFiles = source.filter(file => /\.[cm]?[jt]sx?$/.test(file.path)).map(file => file.path);
const graph = new Map();
const imports = new Map();
function resolve(from, specifier) {
  let base;
  if (specifier.startsWith("@/")) base = "client/" + specifier.slice(2);
  else if (specifier.startsWith("@shared/")) base = "shared/" + specifier.slice(8);
  else if (specifier.startsWith(".")) base = slash(path.join(path.dirname(from), specifier));
  else return null;
  return [base, ...[".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx"].map(extension => base + extension)]
    .find(file => fs.existsSync(file) && fs.statSync(file).isFile());
}
for (const file of [...sourceFiles, ...configs.filter(file => /\.[cm]?[jt]s$/.test(file))]) {
  const syntax = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  const specifiers = [];
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) specifiers.push(node.moduleSpecifier.text);
    if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || node.expression.getText(syntax) === "require") && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) specifiers.push(node.arguments[0].text);
    ts.forEachChild(node, visit);
  }
  visit(syntax);
  imports.set(file, specifiers);
  graph.set(file, specifiers.map(specifier => resolve(file, specifier)).filter(Boolean));
}
const roots = ["client/App.tsx", "server/index.ts", "server/node-build.ts", ...sourceFiles.filter(file => file.startsWith("netlify/") || /\.(test|spec)\./.test(file) || file.endsWith(".d.ts")), ...configs];
const reachable = new Set();
function mark(file) {
  if (reachable.has(file)) return;
  reachable.add(file);
  (graph.get(file) || []).forEach(mark);
}
roots.forEach(mark);
const texts = [...new Set([...reachable, ...source.filter(file => /\.css$/.test(file.path)).map(file => file.path), "index.html"])]
  .filter(file => fs.existsSync(file) && fs.statSync(file).isFile())
  .map(file => ({ file, text: fs.readFileSync(file, "utf8") }));
const images = walk("public").filter(file => /\.(png|jpe?g|webp|avif|gif|svg|ico)$/i.test(file.path));
const missingImageReferences = texts.flatMap(({ file, text }) =>
  [...text.matchAll(/["'(](\/[^"'()\s`]+\.(?:png|jpe?g|gif|webp|avif|svg|ico))(?=["')\s`])/gi)]
    .filter(match => !fs.existsSync(path.join("public", match[1].slice(1))))
    .map(match => ({ source: file, asset: match[1] }))
);
const imageUsage = images.map(file => {
  const assetPath = "/" + file.path.slice(7);
  const escaped = assetPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // A root image must not accidentally match the suffix of /optimized/image.jpg.
  const pattern = new RegExp("(?<![A-Za-z0-9_./-])" + escaped + "(?![A-Za-z0-9_./-])");
  return { ...file, references: texts.filter(item => pattern.test(item.text)).map(item => item.file) };
});
const unusedImages = imageUsage.filter(file => !file.references.length).sort((a, b) => b.bytes - a.bytes);
const usedImages = imageUsage.filter(file => file.references.length);
const hashes = new Map();
for (const file of images) {
  const hash = crypto.createHash("sha256").update(fs.readFileSync(file.path)).digest("hex");
  if (!hashes.has(hash)) hashes.set(hash, []);
  hashes.get(hash).push(file);
}
const duplicates = [...hashes.values()].filter(files => files.length > 1).map(files => ({ bytesEach: files[0].bytes, files: files.map(file => file.path) }));
const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
const dependencies = Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies }).map(name => {
  const references = [...imports].filter(([, list]) => list.some(specifier => specifier === name || specifier.startsWith(name + "/"))).map(([file]) => file);
  return { name, reachableReferences: references.filter(file => reachable.has(file)), unreachableReferences: references.filter(file => !reachable.has(file)) };
});
const directories = ["public", "dist", "node_modules", ".git", "client", "server", "shared", "netlify"].map(directory => {
  const files = walk(directory);
  return { directory, files: files.length, bytes: files.reduce((total, file) => total + file.bytes, 0) };
});
const total = files => files.reduce((sum, file) => sum + file.bytes, 0);
const configFile = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const compilerConfig = ts.parseJsonConfigFileContent(configFile.config, ts.sys, root);
const program = ts.createProgram(compilerConfig.fileNames, {
  ...compilerConfig.options, ignoreDeprecations: "5.0", noUnusedLocals: true, noUnusedParameters: true,
});
const unusedCodeDiagnostics = ts.getPreEmitDiagnostics(program)
  .filter(diagnostic => [6133, 6192, 6196, 6198, 6199].includes(diagnostic.code))
  .map(diagnostic => ({
    path: diagnostic.file ? slash(path.relative(root, diagnostic.file.fileName)) : null,
    line: diagnostic.file && diagnostic.start !== undefined ? diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start).line + 1 : null,
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, " "),
  }));
const report = {
  generatedAt: new Date().toISOString(),
  method: "Static import reachability from application, server, tests, deployment functions and config entry points; literal public asset paths in reachable files and CSS. Unreferenced files are cleanup candidates, not guaranteed safe to delete. Computed asset paths, external hotlinks, source archives and convention-based assets require review. CLI/config tools can be needed without source imports. Folder sizes are logical file sizes, excluding symlinks.",
  summary: { totalImages: images.length, totalImageBytes: total(images), referencedImages: usedImages.length, referencedImageBytes: total(usedImages), unreferencedImages: unusedImages.length, unreferencedImageBytes: total(unusedImages), unreachableSourceFiles: sourceFiles.filter(file => !reachable.has(file)).length },
  directories,
  largestFiles: [...walk("public"), ...walk("dist")].sort((a, b) => b.bytes - a.bytes).slice(0, 25),
  unusedImages,
  usedImages,
  missingImageReferences,
  duplicateImages: duplicates,
  unreachableSourceFiles: sourceFiles.filter(file => !reachable.has(file)).map(file => ({ path: file, bytes: fs.statSync(file).size })),
  dependencies,
  unusedCodeDiagnostics,
};
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/space-audit.json", JSON.stringify(report, null, 2) + "\n");
fs.writeFileSync("reports/unreferenced-images.csv", "path,bytes,MiB\n" + unusedImages.map(file => `${file.path},${file.bytes},${(file.bytes / 1048576).toFixed(3)}`).join("\n") + "\n");
console.log(JSON.stringify({ summary: report.summary, directories, unusedSourceFiles: report.unreachableSourceFiles, dependencyCandidates: dependencies.filter(item => !item.reachableReferences.length), largestUnusedImages: unusedImages.slice(0, 12), duplicateGroups: duplicates.length }, null, 2));
