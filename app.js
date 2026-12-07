
const recipes = [
  {
    title: "Creamy Garlic Parmesan Chicken",
    description: "Tender pan-seared chicken breasts smothered in a rich garlic parmesan cream sauce",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 412,
    prepTime: 15,
    cookTime: 25,
    servings: "4 people",
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "4 boneless skinless chicken breasts",
      "1 cup heavy whipping cream",
      "1/2 cup freshly grated Parmesan cheese",
      "4 cloves garlic, minced",
      "2 tablespoons olive oil & 1 tbsp butter",
      "1 teaspoon Italian seasoning, salt & black pepper"
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and Italian seasoning on both sides.",
      "Heat olive oil in a large skillet over medium-high heat and sear chicken for 6 minutes per side until golden.",
      "Remove chicken and sauté minced garlic in butter for 1 minute until fragrant.",
      "Pour in heavy cream and Parmesan cheese, simmering until the sauce thickens.",
      "Return chicken to the skillet, spoon sauce over top, and serve warm."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "46g",
      carbs: "6g",
      fat: "36g"
    },
    tips: [
      "Pound chicken breasts to an even thickness so they cook uniformly without drying out.",
      "Use freshly grated Parmesan instead of pre-shredded for a smoother, lump-free sauce."
    ]
  },
  {
    title: "Classic Beef Lasagna",
    description: "Layered pasta sheets with rich Bolognese meat sauce, creamy béchamel, and melted mozzarella",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 528,
    prepTime: 30,
    cookTime: 45,
    servings: "6 people",
    difficulty: "Medium",
    category: "Italian",
    ingredients: [
      "500g ground beef",
      "12 lasagna noodles",
      "700g marinara tomato sauce",
      "2 cups ricotta cheese",
      "2 cups shredded mozzarella cheese",
      "1 onion diced, 3 garlic cloves, olive oil & basil"
    ],
    instructions: [
      "Preheat oven to 190°C (375°F) and boil lasagna noodles until al dente.",
      "Brown ground beef with onion and garlic, then stir in marinara sauce and simmer 15 minutes.",
      "Layer meat sauce, noodles, ricotta, and mozzarella repeatedly in a baking dish.",
      "Cover with foil and bake for 30 minutes, then uncover for 15 minutes until bubbly and golden.",
      "Let rest for 10 minutes before slicing so layers hold their shape."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "52g",
      fat: "33g"
    },
    tips: [
      "Letting the lasagna rest after baking prevents the layers from sliding apart when cut.",
      "Add a pinch of nutmeg to the ricotta mixture for authentic Italian depth."
    ]
  },
  {
    title: "Honey Garlic Glazed Salmon",
    description: "Crispy pan-seared salmon fillets coated in a sweet and savory honey garlic soy glaze",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 389,
    prepTime: 10,
    cookTime: 15,
    servings: "2 people",
    difficulty: "Easy",
    category: "Seafood",
    ingredients: [
      "2 salmon fillets (skin-on or skinless)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "3 cloves garlic, minced",
      "1 tablespoon fresh lemon juice",
      "1 tablespoon olive oil & sesame seeds"
    ],
    instructions: [
      "Whisk honey, soy sauce, minced garlic, and lemon juice in a small bowl.",
      "Pat salmon dry and season lightly with salt and pepper.",
      "Sear salmon in hot olive oil for 4 minutes per side until a golden crust forms.",
      "Pour the honey garlic glaze into the pan and baste the salmon for 1–2 minutes until sticky.",
      "Garnish with sesame seeds and serve with steamed rice or broccoli."
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "22g"
    },
    tips: [
      "Patting the salmon dry with paper towels before searing ensures crispy edges.",
      "Watch the glaze closely at the end so the honey caramelizes without burning."
    ]
  },
  {
    title: "Spicy Chicken Shawarma Bowl",
    description: "Middle Eastern spiced chicken served over fluffy basmati rice with garlic sauce and crisp veggies",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    reviews: 295,
    prepTime: 20,
    cookTime: 20,
    servings: "3 people",
    difficulty: "Easy",
    category: "Middle Eastern",
    ingredients: [
      "500g chicken thighs, thinly sliced",
      "2 cups cooked basmati rice",
      "2 tsp shawarma spice blend (cumin, paprika, turmeric, cinnamon)",
      "3 tbsp yogurt & 1 tbsp lemon juice",
      "Cucumber, cherry tomatoes, pickled turnips",
      "Creamy garlic toum sauce"
    ],
    instructions: [
      "Toss sliced chicken with yogurt, lemon juice, olive oil, and shawarma spices.",
      "Cook chicken in a hot skillet for 10–12 minutes until charred and juicy.",
      "Divide warm basmati rice into bowls and top with spiced chicken.",
      "Arrange diced cucumbers, tomatoes, and pickles around the bowl.",
      "Drizzle generously with garlic sauce before serving."
    ],
    nutrition: {
      calories: "590 kcal",
      protein: "44g",
      carbs: "58g",
      fat: "19g"
    },
    tips: [
      "Chicken thighs stay much juicier than breasts when cooked over high heat.",
      "Toast the shawarma spices briefly in the pan for maximum aroma."
    ]
  },
  {
    title: "Thai Red Curry with Vegetables & Chicken",
    description: "Fragrant coconut red curry simmered with tender chicken, bell peppers, and fresh basil",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 340,
    prepTime: 20,
    cookTime: 30,
    servings: "4 people",
    difficulty: "Medium",
    category: "Asian",
    ingredients: [
      "450g chicken breast, bite-sized pieces",
      "1 can (400ml) full-fat coconut milk",
      "3 tablespoons Thai red curry paste",
      "1 red bell pepper & 1 cup broccoli florets",
      "1 tbsp fish sauce & 1 tsp brown sugar",
      "Fresh Thai basil leaves & lime wedges"
    ],
    instructions: [
      "Sauté Thai red curry paste in a tablespoon of coconut cream for 2 minutes until aromatic.",
      "Add chicken pieces and stir-fry for 4 minutes until coated in curry paste.",
      "Pour in the remaining coconut milk, fish sauce, and brown sugar; bring to a gentle simmer.",
      "Add bell peppers and broccoli, cooking for 8–10 minutes until tender-crisp.",
      "Stir in fresh basil leaves and serve over jasmine rice with lime."
    ],
    nutrition: {
      calories: "510 kcal",
      protein: "35g",
      carbs: "18g",
      fat: "34g"
    },
    tips: [
      "Use full-fat coconut milk so the curry has a velvety restaurant-style body.",
      "Add basil right after turning off the heat to keep its bright color and flavor."
    ]
  }
];


const tryAnotherBtn = document.getElementById("tryAnotherBtn");
const recipeImage = document.getElementById("recipeImage");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const prepTimeEl = document.getElementById("prepTime");
const cookTimeEl = document.getElementById("cookTime");
const servingsEl = document.getElementById("servings");
const difficultyBadge = document.getElementById("difficultyBadge");
const categoryBadge = document.getElementById("categoryBadge");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDesc = document.getElementById("recipeDesc");
const timeAlert = document.getElementById("timeAlert");

const ingredientsList = document.getElementById("ingredientsList");
const instructionsList = document.getElementById("instructionsList");
const nutritionGrid = document.getElementById("nutritionGrid");
const tipsList = document.getElementById("tipsList");

let currentRecipeIndex = -1;


function getRandomRecipeIndex() {
  if (recipes.length <= 1) return 0;

  let randomIndex = Math.floor(Math.random() * recipes.length);
  while (randomIndex === currentRecipeIndex) {
    randomIndex = Math.floor(Math.random() * recipes.length);
  }
  currentRecipeIndex = randomIndex;
  return randomIndex;
}


function displayRecipe(recipe) {
  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.title;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = `(${recipe.reviews} reviews)`;
  prepTimeEl.textContent = `${recipe.prepTime} min`;
  cookTimeEl.textContent = `${recipe.cookTime} min`;
  servingsEl.textContent = recipe.servings;
  difficultyBadge.textContent = recipe.difficulty;
  categoryBadge.textContent = recipe.category;
  recipeTitle.textContent = recipe.title;
  recipeDesc.textContent = recipe.description;

 
  const totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime >= 45) {
    timeAlert.classList.remove("d-none");
    timeAlert.classList.add("d-flex");
  } else {
    timeAlert.classList.add("d-none");
    timeAlert.classList.remove("d-flex");
  }

  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach((ingredient, idx) => {
    const li = document.createElement("li");
    li.className = "d-flex align-items-center gap-3";
    li.innerHTML = `
      <span class="step-badge rounded-circle d-inline-flex align-items-center justify-content-center">${idx + 1}</span>
      <span class="text-dark">${ingredient}</span>
    `;
    ingredientsList.appendChild(li);
  });

  
  instructionsList.innerHTML = "";
  recipe.instructions.forEach((step, idx) => {
    const li = document.createElement("li");
    li.className = "d-flex align-items-start gap-3";
    li.innerHTML = `
      <span class="step-badge rounded-circle d-inline-flex align-items-center justify-content-center mt-1">${idx + 1}</span>
      <span class="text-dark">${step}</span>
    `;
    instructionsList.appendChild(li);
  });


  nutritionGrid.innerHTML = `
    <div class="col-6 col-sm-3">
      <div class="bg-cream rounded-4 p-3 text-center">
        <div class="text-muted small">Calories</div>
        <div class="fw-bold text-dark fs-6 mt-1">${recipe.nutrition.calories}</div>
      </div>
    </div>
    <div class="col-6 col-sm-3">
      <div class="bg-cream rounded-4 p-3 text-center">
        <div class="text-muted small">Protein</div>
        <div class="fw-bold text-success fs-6 mt-1">${recipe.nutrition.protein}</div>
      </div>
    </div>
    <div class="col-6 col-sm-3">
      <div class="bg-cream rounded-4 p-3 text-center">
        <div class="text-muted small">Carbs</div>
        <div class="fw-bold text-primary fs-6 mt-1">${recipe.nutrition.carbs}</div>
      </div>
    </div>
    <div class="col-6 col-sm-3">
      <div class="bg-cream rounded-4 p-3 text-center">
        <div class="text-muted small">Fat</div>
        <div class="fw-bold text-orange fs-6 mt-1">${recipe.nutrition.fat}</div>
      </div>
    </div>
  `;

 
  tipsList.innerHTML = "";
  recipe.tips.forEach((tip) => {
    const div = document.createElement("div");
    div.className = "bg-cream border-start border-4 border-warning rounded-3 p-3 d-flex align-items-start gap-2";
    div.innerHTML = `
      <i class="fa-solid fa-lightbulb text-warning mt-1"></i>
      <span class="text-dark small">${tip}</span>
    `;
    tipsList.appendChild(div);
  });
}


tryAnotherBtn.addEventListener("click", () => {
  const index = getRandomRecipeIndex();
  displayRecipe(recipes[index]);
});


displayRecipe(recipes[getRandomRecipeIndex()]);