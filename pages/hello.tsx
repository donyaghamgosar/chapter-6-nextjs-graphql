import Head from "next/head";
import Link from "next/link";

export default function Hello() {
  return (
    <main className="container">
      <Head><title>Hello - Chapter 6</title><meta name="description" content="Next.js example page" /></Head>
      <h1>Hello from Next.js</h1>
      <p>This page is retained from the Chapter 5 project.</p>
      <Link href="/">Back home</Link>
    </main>
  );
}
