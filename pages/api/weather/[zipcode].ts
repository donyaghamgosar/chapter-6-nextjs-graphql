import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const zipcode = String(req.query.zipcode ?? "");
  return res.status(200).json({ zipcode, weather: "sunny", temp: 35 });
}
