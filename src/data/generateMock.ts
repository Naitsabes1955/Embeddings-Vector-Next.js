import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "fs";
import * as dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });

const texts = [
    "El desarrollo de software con Typescript y Next.js son geniales",
    "La Veterinaria es una ciencia médica para los animales",
    "Los postres por lo general llevan huevos y leche",
];

async function main() {
  const entries = [];
  for (const text of texts) {
    const result = await model.embedContent(text);
    entries.push({ text, vector: result.embedding.values });
    console.log(`✓ Vectorizado: "${text}"`);
  }
  fs.writeFileSync(
    "src/data/mockDatabase.ts",
    `export const MOCK_EMBEDDINGS = ${JSON.stringify(entries, null, 2)};`
  );
  console.log("✅ mockDatabase.ts actualizado con vectores reales");
}

main();