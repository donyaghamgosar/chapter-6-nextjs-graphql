import { db } from "./data";

interface WeatherInterface {
  zip: string;
  weather: string;
  tempC: string;
  tempF: string;
  friends: string[];
}

export const resolvers = {
  Query: {
    weather: async (_: unknown, param: { zip?: string }) => {
      const found = db.find((item) => item.zip === param.zip);
      return found ? [found] : [];
    }
  },
  Mutation: {
    // As in the book's exercise, this resolver demonstrates the mutation shape.
    // The sample dataset is static, so it returns the matching record without persisting changes.
    weather: async (_: unknown, param: { data: WeatherInterface }) => {
      const found = db.find((item) => item.zip === param.data.zip);
      return found ? [found] : [];
    }
  }
};
