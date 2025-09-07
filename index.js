function loadRecipes() {
  axios
    .get("https://dummyjson.com/recipes")
    .then((res) => {
      const recipes = res.data.recipes.slice(0, 3); // only first 3
      const container = document.querySelector("#recipeCards");

      recipes.forEach((recipe) => {
        container.innerHTML += `
              <div class="col-md-4 mb-4">
                <div class="card h-100">
                  <img src="${recipe.image}" class="card-img-top" alt="${recipe.name}">
                  <div class="card-body text-center">
                    <h5 class="card-title">${recipe.name}</h5>
                    <p class="card-text">${recipe.cuisine}</p>
                    <button class="btn btn-primary" onclick="viewRecipe(${recipe.id})">View Recipe</button>
                  </div>
                </div>
              </div>`;
      });
    })
    .catch((err) => {
      console.log(err);
    });
}

function viewRecipe(id) {
  localStorage.setItem("selectedRecipeId", id);
  window.location.href = "recipe.html";
}

loadRecipes();
//  recepie sections

function getRecipe() {
  const recipeId = localStorage.getItem("selectedRecipeId");
  console.log(recipeId);

  axios
    .get(`https://dummyjson.com/recipes/${recipeId}`)
    .then((res) => {
      const recipe = res.data;
      console.log(recipe);

      document.querySelector("#card-title").innerHTML = `
            <div class="col-md-8">
              <div class="card shadow">
                <img src="${recipe.image}" class="card-img-top" alt="${
        recipe.name
      }">
                <div class="card-body text-center">
                  <h3 class="card-title">${recipe.name}</h3>
                  <p class="card-text"><strong>Cuisine:</strong> ${
                    recipe.cuisine
                  }</p>
                  <p class="card-text"><strong>Prep Time:</strong> ${
                    recipe.prepTimeMinutes
                  } min</p>
                  <p class="card-text"><strong>Cook Time:</strong> ${
                    recipe.cookTimeMinutes
                  } min</p>
                  <p class="card-text"><strong>Ingredients:</strong> ${recipe.ingredients.join(
                    ", "
                  )}</p>
                  <p class="card-text"><strong>Instructions:</strong> ${
                    recipe.instructions
                  }</p>
                </div>
              </div>
            </div>`;
    })
    .catch((err) => {
      console.log(err);
    });
}

getRecipe(); // call on page load
