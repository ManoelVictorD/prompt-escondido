// Frescor da fonte do caso: falha quando a revisão vence, para ninguém
// citar CVE velho como se fosse conferido hoje.
import { FONTE_CASO } from "../src/lib/analisador.js";
const revisado = new Date(`${FONTE_CASO.revisadoEm}T12:00:00Z`);
const vence = new Date(revisado.getTime() + FONTE_CASO.validadeDias * 86400000);
const agora = new Date();
console.log(`fonte revisada em ${FONTE_CASO.revisadoEm}, válida até ${vence.toISOString().slice(0, 10)}`);
if (agora > vence) { console.error("frescor vencido: reconferir a fonte do caso"); process.exit(1); }
console.log("frescor: dentro da validade");
