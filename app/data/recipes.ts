export type Recipe = {
  id: number;
  name: string;
  image: string;
  description: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
    description: "Creamy and delicious paneer curry.",
    ingredients: [
      "Paneer",
      "Tomatoes",
      "Onions",
      "Butter",
      "Cream",
      "Spices",
    ],
    steps: [
      "Heat butter in a pan.",
      "Add onions and tomatoes.",
      "Cook until soft and blend into a paste.",
      "Add spices and cream.",
      "Add paneer pieces and cook for 5 minutes.",
      "Serve hot with naan or rice.",
    ],
  },
  {
    id: 2,
    name: "Veg Fried Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    description: "Quick and tasty vegetable fried rice.",
    ingredients: [
      "Cooked rice",
      "Carrots",
      "Capsicum",
      "Onions",
      "Soy sauce",
      "Salt",
    ],
    steps: [
      "Heat oil in a pan.",
      "Add chopped vegetables.",
      "Cook the vegetables for a few minutes.",
      "Add cooked rice.",
      "Add soy sauce and salt.",
      "Mix well and serve hot.",
    ],
  },
  {
    id: 3,
    name: "Masala Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
    description: "Crispy dosa filled with spicy potato masala.",
    ingredients: [
      "Dosa batter",
      "Potatoes",
      "Onions",
      "Mustard seeds",
      "Curry leaves",
      "Turmeric",
    ],
    steps: [
      "Boil and mash the potatoes.",
      "Prepare the potato masala with onions and spices.",
      "Spread dosa batter on a hot pan.",
      "Cook until crispy.",
      "Add potato masala in the centre.",
      "Fold and serve with chutney.",
    ],
  },
  {
    id: 4,
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    description: "Soft and rich chocolate cake.",
    ingredients: [
      "Flour",
      "Cocoa powder",
      "Sugar",
      "Milk",
      "Butter",
      "Baking powder",
    ],
    steps: [
      "Mix flour, cocoa powder, sugar and baking powder.",
      "Add milk and melted butter.",
      "Mix until the batter is smooth.",
      "Pour into a prepared cake tin.",
      "Bake until cooked through.",
      "Cool and serve.",
    ],
  },
];