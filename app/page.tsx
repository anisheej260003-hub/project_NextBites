
import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main className="home">

      <section className="hero">
        <p className="eyebrow">
          YOUR DAILY DOSE OF DELICIOUS
        </p>

        <h1>
          Find your next <span>bite.</span>
        </h1>

        <p className="hero-description">
          Explore delicious recipes, discover new flavours,
          and make every meal special.
        </p>
      </section>

      <section className="recipes-section" id="recipes">

        <div className="section-heading">
          <div>
            <p className="eyebrow">
              EXPLORE OUR COLLECTION
            </p>

            <h2>Popular Recipes</h2>
          </div>

          <p>{recipes.length} delicious recipes</p>
        </div>

        <div className="grid">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>

      </section>

      <footer className="footer" id="about">
        <h2>NextBites.</h2>
        <p>Good food. Great moments.</p>
      </footer>

    </main>
  );
}
