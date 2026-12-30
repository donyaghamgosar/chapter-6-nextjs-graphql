import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const response = await fetch("https://www.usemodernfullstack.dev/api/v1/users");
    if (!response.ok) return res.status(response.status).json({ error: "Could not fetch users" });
    const users = await response.json();
    return res.status(200).json(users);
  } catch {
    return res.status(500).json({ error: "External API request failed" });
  }
}
