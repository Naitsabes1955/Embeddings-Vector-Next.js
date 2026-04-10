import * as fs from "fs";
import { MOCK_EMBEDDINGS } from "./mockDatabase";

const vectors = MOCK_EMBEDDINGS
  .map(item => item.vector.join("\t"))
  .join("\n");

const metadata = MOCK_EMBEDDINGS
  .map(item => item.text)
  .join("\n");

fs.writeFileSync("tensors.tsv", vectors);
fs.writeFileSync("metadata.tsv", metadata);

console.log("✅ Archivos exportados: tensors.tsv y metadata.tsv");


/* Api_gemini= AIzaSyDfufK3QbvhRQB4jtaHaneTlYb7o0E82aQ */