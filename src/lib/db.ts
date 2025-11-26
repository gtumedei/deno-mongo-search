import { MongoClient } from "mongodb"

export const client = new MongoClient(
  "mongodb://admin:admin@localhost:27017/?authSource=admin&directConnection=true"
)
