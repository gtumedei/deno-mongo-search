import { client } from "./lib/db.ts"
import { openai } from "./lib/openai.ts"

await client.connect()

const db = client.db("test")
const ingredients = db.collection("ingredients")

const ingredientName = Deno.args[0] ?? "tomato"

console.log(`Generating embedding for ingredient: "${ingredientName}"`)

const embeddingRes = await openai.embeddings.create({
  model: "text-embedding-ada-002",
  input: ingredientName,
})

console.log("Inserting ingredient")
await ingredients.insertOne({
  name: ingredientName,
  name_embedding: embeddingRes.data[0].embedding,
})

console.log("Done")
await client.close()
