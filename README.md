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
