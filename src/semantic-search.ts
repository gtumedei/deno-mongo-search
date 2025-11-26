import { client } from "./lib/db.ts"
import { openai } from "./lib/openai.ts"

await client.connect()

const db = client.db("test")
const ingredients = db.collection("ingredients")

const query = Deno.args[0] ?? "pomodoro"

console.log(`Generating embedding for query: "${query}"`)

const embeddingRes = await openai.embeddings.create({
  model: "text-embedding-ada-002",
  input: query,
})

console.log("Querying MongoDB")
const results = await ingredients
  .aggregate([
    {
      $vectorSearch: {
        index: "ingredient_vector_index",
        path: "name_embedding",
        queryVector: embeddingRes.data[0].embedding,
        numCandidates: 200,
        limit: 5,
      },
    },
    {
      $project: {
        name: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ])
  .toArray()

console.log("Results:")
console.log(results)

await client.close()
