import Link from "next/link";

type RecipeCardProps = {
  id: number;
  name: string;
  image: string;
  description: string;
};

export default function RecipeCard({
  id,
  name,
  image,
  description,
}: RecipeCardProps) {
  return (
    <div className="recipe-card">
      <img src={image} alt={name} />

      <div className="recipe-info">
        <h3>{name}</h3>
        <p>{description}</p>

        <Link href={`/recipe/${id}`}>
          View Recipe
        </Link>
      </div>
    </div>
  );
}