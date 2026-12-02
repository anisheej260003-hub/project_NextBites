
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Fresh basil",
      "Olive oil",
    ],
    steps: [
      "Prepare the pizza dough.",
      "Spread tomato sauce over the dough.",
      "Add mozzarella cheese.",
      "Bake until the crust becomes golden.",
      "Add fresh basil and serve.",
    ],
  },
  {
    id: "pasta-alfredo",
    title: "Pasta Alfredo",
    emoji: "🍝",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "Pasta",
      "Butter",
      "Fresh cream",
      "Garlic",
      "Parmesan cheese",
    ],
    steps: [
      "Boil pasta until cooked.",
      "Heat butter in a pan.",
      "Add garlic and cook briefly.",
      "Add cream and parmesan cheese.",
      "Mix pasta with the sauce and serve.",
    ],
  },
  {
    id: "vegetable-biryani",
    title: "Vegetable Biryani",
    emoji: "🍛",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Indian",
    ingredients: [
      "Basmati rice",
      "Mixed vegetables",
      "Onions",
      "Biryani masala",
      "Yogurt",
      "Mint leaves",
    ],
    steps: [
      "Wash and soak basmati rice.",
      "Cook mixed vegetables with spices.",
      "Prepare the rice separately.",
      "Layer rice and vegetables in a pot.",
      "Cook together until the flavours combine.",
      "Garnish with mint leaves and serve.",
    ],
  },
  {
    id: "chocolate-cake",
    title: "Chocolate Cake",
    emoji: "🍰",
    minutes: 50,
    difficulty: "Medium",
    cuisine: "Dessert",
    ingredients: [
      "Flour",
      "Cocoa powder",
      "Sugar",
      "Milk",
      "Butter",
      "Baking powder",
    ],
    steps: [
      "Mix flour, cocoa powder and baking powder.",
      "Add sugar, milk and melted butter.",
      "Mix until the batter is smooth.",
      "Pour into a cake mould.",
      "Bake until fully cooked.",
      "Cool before serving.",
    ],
  },
  {
    id: "pancakes",
    title: "Fluffy Pancakes",
    emoji: "🥞",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "Flour",
      "Milk",
      "Egg",
      "Sugar",
      "Baking powder",
      "Butter",
    ],
    steps: [
      "Mix flour, sugar and baking powder.",
      "Add milk and egg.",
      "Mix until smooth.",
      "Heat a pan with butter.",
      "Pour batter onto the pan.",
      "Cook both sides and serve.",
    ],
  },
  {
    id: "tacos",
    title: "Mexican Tacos",
    emoji: "🌮",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Mexican",
    ingredients: [
      "Taco shells",
      "Beans",
      "Tomatoes",
      "Onions",
      "Cheese",
      "Lettuce",
    ],
    steps: [
      "Prepare the beans and vegetables.",
      "Warm the taco shells.",
      "Add beans inside each shell.",
      "Add tomatoes, onions and lettuce.",
      "Top with cheese and serve.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
