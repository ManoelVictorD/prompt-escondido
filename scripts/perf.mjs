// Orçamento de performance: página leve, sem dependência de runtime.
import { statSync } from "node:fs";
const arquivos = ["index.html", "src/styles.css", "src/main.js", "src/lib/analisador.js"];
let total = 0;
for (const arquivo of arquivos) {
  const bytes = statSync(new URL(`../${arquivo}`, import.meta.url)).size;
  console.log(`${arquivo}: ${bytes} bytes`);
  total += bytes;
}
const orcamento = 90000;
console.log(`total ${total} de ${orcamento} bytes`);
if (total > orcamento) { console.error("orçamento de performance estourado"); process.exit(1); }
