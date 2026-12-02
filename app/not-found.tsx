
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Recipe Not Found!</h2>
      <p>Sorry, the recipe you are looking for does not exist.</p>

      <Link href="/" className="home-button">
        Back to Home
      </Link>
    </main>
  );
}
