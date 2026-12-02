import { recipes } from "../../data/recipes";
import { notFound } from "next/navigation";

type RecipePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id.toString(),
  }));
}

export default async function RecipePage({
  params,
}: RecipePageProps) {
  const { id } = await params;

  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="recipe-detail-image"
      />

      <h1>{recipe.name}</h1>

      <p>{recipe.description}</p>

      <section>
        <h2>Ingredients</h2>

        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Preparation Steps</h2>

        <ol>
          {recipe.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}