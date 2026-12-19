// Checks every recipe file: required fields, photo exists, id matches the file name.
import fs from "node:fs";
import path from "node:path";

const dir = "content/recipes";
let bad = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const problems = [];
  let r;
  try { r = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); }
  catch (e) { console.log(`✗ ${f}: JSON inválido (${e.message})`); bad++; continue; }
  if (r.id + ".json" !== f) problems.push("id diferente do nome do ficheiro");
  for (const k of ["title", "image", "intro"]) if (!r[k]) problems.push(`falta ${k}`);
  for (const k of ["tags", "sources", "info", "ingredients", "steps", "notes", "variants", "logs"]) if (!Array.isArray(r[k])) problems.push(`${k} tem de ser uma lista`);
  if (r.image && !fs.existsSync(path.join("public/img", r.image))) problems.push(`foto ${r.image} não existe`);
  if (problems.length) { bad++; console.log(`✗ ${f}: ${problems.join("; ")}`); }
}
console.log(bad ? `${bad} ficheiro(s) com problemas` : "Tudo certo.");
process.exit(bad ? 1 : 0);
