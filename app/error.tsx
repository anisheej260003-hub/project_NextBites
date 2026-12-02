
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="error-container">
      <h1>Something Went Wrong!</h1>

      <p>
        Sorry, something unexpected happened while loading NextBites.
      </p>

      <button onClick={() => reset()}>
        Try Again
      </button>
    </main>
  );
}
