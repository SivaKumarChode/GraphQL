import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs } from "./graphql/typeDefs.js";
import { resolvers } from "./graphql/resolvers.js";
import cors from "cors";
import { dbConnection } from "./config/dbConnection.js";
import { verifyToken } from "./middlewares/verifyToken.js";

async function runServer() {
  try {
    const app = express();
    const PORT = 5500;

    const apolloServer = new ApolloServer({
      typeDefs: typeDefs,
      resolvers: resolvers,
    });

    await apolloServer.start();
    app.use(
      "/graphql",
      cors(),
      express.json(),
      expressMiddleware(apolloServer, {
        context: async ({ req }) => {
          const user = await verifyToken(req); // 👈 pass token only
          return { user }; // 👈 must return object
        },
      }),
      // expressMiddleware(apolloServer, {
      //   context: async ({ req }) => {
      //     const token = req.headers.authorization; // 👈 string
      //     const user = await verifyToken(token); // 👈 pass token only
      //     return { user }; // 👈 must return object
      //   },
      // }),
    );
    dbConnection();

    app.listen(PORT, () => {
      console.log(`server running successfully ${PORT}`);
    });
  } catch (error) {
    console.log(error.message);
  }
}
runServer();
