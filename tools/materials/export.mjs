import fs from "node:fs/promises";
import path from "node:path";
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";

const [database] = process.argv.slice(2);
if (!database) throw Error("Pass the private SQLite database path");
const require = createRequire(import.meta.url);
const loc = require.resolve("@oai/artifact-tool", { paths: [process.env.ARTIFACT_NODE_MODULES || process.cwd()] });
const {Workbook, SpreadsheetFile} = await import(pathToFileURL(loc).href);
const script = fileURLToPath(new URL("./report.py",import.meta.url));
const tables = JSON.parse(execFileSync(process.env.PYTHON || "python",[script,database],{encoding:"utf8",maxBuffer:32*1024*1024}));
const wb=Workbook.create();
for (const [name,rows] of Object.entries(tables)) {
  const sh=wb.worksheets.add(name);
  const cols=rows[0].length;
  const area=sh.getRangeByIndexes(0,0,rows.length,cols);
  area.values=rows;
  const head=sh.getRangeByIndexes(0,0,1,cols);
  head.format.fill="#163D48";
  head.format.font.color="#FFFFFF";
  head.format.font.bold=true;
  sh.freezePanes.freezeRows(1);
  for (let c=0;c<cols;c++) {
    const col=sh.getRangeByIndexes(0,c,rows.length,1);
    const lengths=rows.map(r=>String(r[c]??"").length).sort((a,b)=>a-b);
    col.format.columnWidth=Math.max(12,Math.min(80,lengths[Math.floor(lengths.length*0.90)]+2));
    if (["Share","Fraction attributed","source_share","fraction"].includes(rows[0][c]) && rows.length>1)
      sh.getRangeByIndexes(1,c,rows.length-1,1).setNumberFormat("0.00%");
  }
}
const out=path.join(path.dirname(await fs.realpath(database)),"Production research.xlsx");
const tmp=out+"."+process.pid+".tmp";
await (await SpreadsheetFile.exportXlsx(wb)).save(tmp);
await fs.rename(tmp,out);
console.log(out);
