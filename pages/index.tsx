import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <h1>Chapter 6 - REST and GraphQL APIs</h1>
      <p>This Next.js project demonstrates REST endpoints and an Apollo GraphQL API.</p>
      <ul>
        <li><Link href="/components/weather">Weather component</Link></li>
        <li><Link href="/hello">Hello page</Link></li>
        <li><a href="/api/weather/96815">REST weather API example</a></li>
        <li><a href="/api/graphql">Apollo GraphQL Sandbox</a></li>
      </ul>
    </main>
  );
}
