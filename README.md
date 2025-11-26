# deno-mongo-search

This project includes all you need to get started with semantic search using MongoDB with Docker and Deno+TypeScript.

**What you'll get**: an `ingredients` collection where you can perform semantic search by ingredient name.

## Docker setup

Run these two commands from within the project folder:

```bash
# Generate security files (keyfile and passwordFile)
export ADMIN_PASSWORD="admin" MONGOT_PASSWORD="mongotPassword" && docker compose --profile setup run --rm setup-generator

# Start services
docker compose up mongod mongot -d
```

## Deno scripts

There are three scripts:

```bash
# Create the vector search index on the test.ingredients collection (only needed once)
deno task create-index

# Insert a new ingredient by name ("tomato" is used if no name is passed)
deno task insert-ingredient [ingredient-name]

# Search ingredients semantically ("pomodoro" is used if no query is passed)
deno task semantic-search [query]
```

A `.env` file with an OpenAI API key is required to generate the embeddings. See `.env.example.`

## Sources and credits

- The Docker setup is basically the same as [mdb-community-search](https://github.com/JohnGUnderwood/mdb-community-search).
- I read  the official MongoDB [guides](https://www.mongodb.com/docs/atlas/atlas-vector-search/tutorials/vector-search-tutorial) on semantic search but they are very confusing and in some cases just straight up don't work.
- I wish there was a guide for Mongo that is as well-written as [this one](https://orm.drizzle.team/docs/guides/vector-similarity-search) from Drizzle ORM.
