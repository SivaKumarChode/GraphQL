const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const cors=require("cors");
const { typeDefs } = require("./typeDefs");
const { resolvers } = require("./resolvers");
const expressServer = async () => {
  const app = express();


  const apolloServer = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers,
  });

  await apolloServer.start();
  app.use("/graphql", cors(), express.json(), expressMiddleware(apolloServer));

  app.listen(5500, () => {
    console.log(`server running successfully`);
  });
};

expressServer();
