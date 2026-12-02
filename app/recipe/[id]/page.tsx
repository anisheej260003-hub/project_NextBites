
import { getRecipe } from "../../data/recipes";
import { notFound } from "next/navigation";

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail">

      <div className="detail-hero">
        <div className="detail-emoji">
          {recipe.emoji}
        </div>

        <p className="eyebrow">
          {recipe.cuisine} CUISINE
        </p>

        <h1>{recipe.title}</h1>

        <div className="detail-meta">
          <span>⏱ {recipe.minutes} minutes</span>
          <span>{recipe.difficulty}</span>
          <span>{recipe.cuisine}</span>
        </div>
      </div>

      <div className="detail-content">

        <section className="ingredients">
          <h2>Ingredients</h2>

          <ul>
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="steps">
          <h2>Cooking Instructions</h2>

          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <a href="/" className="back-link">
          ← Back to recipes
        </a>

      </div>

    </main>
  );
}
