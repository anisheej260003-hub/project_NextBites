"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import { recipes } from "../data/recipes";

export default function RecipeGrid() {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="recipes-section">
      <h2>Explore Recipes</h2>

      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="recipe-grid">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}
            name={recipe.name}
            image={recipe.image}
            description={recipe.description}
          />
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <p>No recipes found.</p>
      )}
    </section>
  );
}