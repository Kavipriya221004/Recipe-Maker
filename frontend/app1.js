const recipee = [
    { id: 1, name: "Friedrice", ingredients: [
    {
        name: "Rice",
        quantity: 1,
        unit: 'kg'
      },
      {
        name: "Water",
        quantity: 1,
        unit: 'ml'
      },
      {
        name: "vegetable oil",
        quantity: 1,
        unit: 'ml'
      },
      {
        name: "garlic",
        quantity: 1,
        unit: 'count'
      },
      {
        name: "onion",
        quantity: 1,
        unit: 'count'
      },
      {
        name: "carrot",
        quantity: 1,
        unit: 'count'
      },
     {
        name: "peas",
        quantity: 1,
        unit: 'count'
      },
      {
        name: "egg",
        quantity: 1,
        unit: 'count'
      },
      {
        name: "capsicum",
        quantity: 1,
        unit: 'count'
    },
      {
        name: "salt",
        quantity: 1,
         unit: 'pinch'
      },
      {
        name: "pepper",
        quantity: 1,
        unit: 'g'
       }
 ] },
    {id:2,name:"Noodles",
      ingredients:[{
      name: "Noodles",
      quantity: 1,
      unit: 'kg'
   },
    {
      name: "Water",
      quantity: 1,
      unit: 'ml'
    },
    {
      name: "Oil",
      quantity: 1,
      unit: 'ml'
    },
    {
      name:"ginger",
      quantity: 1,
      unit: 'count'
   },
    {
      name: "onion",
      quantity: 1,
      unit: 'count'
    },
    {
      name: "carrot",
      quantity: 1,
      unit: 'count'
    },
    {
      name: "peas",
      quantity: 1,
      unit: 'count'
    },
    {
       name: "egg",
      quantity: 1,
      unit: 'count'
    },
    {
      name: "capsicum",
      quantity: 1,
      unit: 'count'
     },
    {
      name: "salt",
      quantity: 1,
      unit: 'pinch'
    },
    {
      name: "pepper",
      quantity: 1,
      unit: 'g'
    }]
    }
  ]

  const recipe_names = recipee.map(item => item.name);
  console.log(recipe_names);
  function getIngredient(id) {
    let res = recipee.find(item => item.id).ingredients
    return res.map(item => item.name)
  }
  
  let ingredient = getIngredient(1);
  console.log(ingredient)
  const select=document.getElementById("recipe")
  const option1=document.createElement('option')
  option1.text="Noodles"
  option1.value="Noodles"
  const option2=document.createElement('option')
  option2.text="Friedrice"
  option2.value="Friedrice"
  for(let recipeName of recipe_names) {
   const option1=document.createElement('option')
   option1.text=recipeName
   option1.value=recipeName
   select.appendChild(option1)
  }
  console.log(select)
  const member=document.getElementById('member')
  console.log(member)
  function getIngredientquan(id,member2) {
  let ingredients = recipee.find(item1 => item1.id === id).ingredients
  //let finalvalue=res.map(item1 => item1.quantity)
  if(member2===1)
   {
     return ingredients
   }
   else
   {
       let resul = ingredients.map(item => {
         return { ...item, quantity : item.quantity * member2}
       })
       console.log("resul",resul);
       return resul;
   }
  }
  let ingredient1 = getIngredientquan(1,1);
  console.log("ingredient1",ingredient1)
  async function getRecipes() {
    try {
        const response = await fetch('http://localhost:4000/recipe/get-all-recipes', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const recipes = await response.json();
        const recipeSelect = document.getElementById('recipe');
        recipeSelect.innerHTML = '';
        recipes.forEach(recipe => {
            const option = document.createElement('option');
            option.value = recipe.id;
            option.textContent = recipe.name;
            recipeSelect.appendChild(option);
        });
    } catch (error) {
        console.log('Error fetching recipes:', error);
    }
  }
  getRecipes()