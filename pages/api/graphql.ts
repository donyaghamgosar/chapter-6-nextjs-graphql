import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import type { NextApiHandler, NextApiRequest, NextApiResponse } from "next";
import { resolvers } from "../../graphql/resolvers";
import { typeDefs } from "../../graphql/schema";

const server = new ApolloServer({ typeDefs, resolvers });
const apolloHandler = startServerAndCreateNextHandler(server);

const allowCors = (handler: NextApiHandler): NextApiHandler => async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  res.setHeader("Allow", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");

  if (req.method === "OPTIONS") return res.status(200).end();
  return handler(req, res);
};

export default allowCors(apolloHandler);
