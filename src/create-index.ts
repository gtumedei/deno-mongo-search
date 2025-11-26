import { client } from "./lib/db.ts"

await client.connect()
console.log("Creating vector search index")
const db = client.db("test")

await db.command({
  createSearchIndexes: "ingredients",
  indexes: [
    {
      name: "ingredient_vector_index",
      type: "vectorSearch",
      definition: {
        fields: [
          {
            type: "vector",
            path: "name_embedding",
            numDimensions: 1536, // The size must match the one required by the embedding model you are going to use
            similarity: "cosine",
          },
        ],
      },
    },
  ],
})

console.log("Done")
await client.close()
