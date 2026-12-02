import RecipeGrid from "./components/RecipeGrid";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to NextBites!</h1>
        <p>
          Discover delicious recipes, explore new flavours,
          and make every meal special.
        </p>
      </section>

      {/* Recipe Section */}
      <RecipeGrid />
    </main>
  );
}