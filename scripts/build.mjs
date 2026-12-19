import { readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const [template,styles,app,raw]=await Promise.all([readFile(resolve(root,"site/index.template.html"),"utf8"),readFile(resolve(root,"site/styles.css"),"utf8"),readFile(resolve(root,"site/app.js"),"utf8"),readFile(resolve(root,"data/catalog.json"),"utf8")]);
const catalog=JSON.parse(raw);
if(!Array.isArray(catalog.entries)) throw new Error("catalog entries must be an array");
const slash=String.fromCharCode(92);
const safeData=JSON.stringify(catalog).replaceAll("<",slash+"u003c");
const html=template.replace("/*__STYLES__*/",styles.replace(/<\/style/gi,"<"+slash+"/style")).replace("/*__DATA__*/",safeData).replace("/*__APP__*/",app.replace(/<\/script/gi,"<"+slash+"/script"));
if(html.includes("__STYLES__")||html.includes("__DATA__")||html.includes("__APP__")) throw new Error("unfilled template marker");
await writeFile(resolve(root,"index.html"),html,"utf8");
process.stdout.write("Built index.html with "+catalog.entries.length+" entries\n");