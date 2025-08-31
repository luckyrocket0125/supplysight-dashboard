const express = require("express");
const ApolloServer = require("apollo-server-express").ApolloServer;
const cors = require("cors");
const typeDefs = require("./schema").typeDefs;
const resolvers = require("./resolvers").resolvers;

const PORT = 4000;

async function start() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

start();
