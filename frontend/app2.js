// document.addEventListener('DOMContentLoaded', function() {
//     const recipee = [
//         { id: 1, name: "Friedrice", ingredients: [
//             { name: "Rice", quantity: 1, unit: 'kg' },
//             { name: "Water", quantity: 1, unit: 'ml' },
//             { name: "vegetable oil", quantity: 1, unit: 'ml' },
//             { name: "garlic", quantity: 1, unit: 'count' },
//             { name: "onion", quantity: 1, unit: 'count' },
//             { name: "carrot", quantity: 1, unit: 'count' },
//             { name: "peas", quantity: 1, unit: 'count' },
//             { name: "egg", quantity: 1, unit: 'count' },
//             { name: "capsicum", quantity: 1, unit: 'count' },
//             { name: "salt", quantity: 1, unit: 'pinch' },
//             { name: "pepper", quantity: 1, unit: 'g' }
//         ] },
//         { id: 2, name: "Noodles", ingredients: [
//             { name: "Noodles", quantity: 1, unit: 'kg' },
//             { name: "Water", quantity: 1, unit: 'ml' },
//             { name: "Oil", quantity: 1, unit: 'ml' },
//             { name: "ginger", quantity: 1, unit: 'count' },
//             { name: "onion", quantity: 1, unit: 'count' },
//             { name: "carrot", quantity: 1, unit: 'count' },
//             { name: "peas", quantity: 1, unit: 'count' },
//             { name: "egg", quantity: 1, unit: 'count' },
//             { name: "capsicum", quantity: 1, unit: 'count' },
//             { name: "salt", quantity: 1, unit: 'pinch' },
//             { name: "pepper", quantity: 1, unit: 'g' }
//         ]}
//     ];

//     const recipeNames = recipee.map(item => item.name);
//     console.log(recipeNames);

//     function getIngredientquan(id, member2) {
//         let ingredients = recipee.find(item => item.id === id).ingredients;
//         if (member2 === 1) {
//             return ingredients;
//         } else {
//             return ingredients.map(item => ({
//                 ...item,
//                 quantity: item.quantity * member2
//             }));
//         }
//     }

//     const select = document.getElementById("recipe");
//     recipeNames.forEach(recipeName => {
//         const option = document.createElement('option');
//         option.text = recipeName;
//         option.value = recipeName;
//         select.appendChild(option);
//     });

//     document.querySelector('form').addEventListener('submit', function(event) {
//         event.preventDefault();
//         const selectedRecipeName = select.value;
//         const selectedRecipe = recipee.find(item => item.name === selectedRecipeName);
//         const memberCount = parseInt(document.getElementById('member').value, 10);
        
//         if (selectedRecipe && memberCount > 0) {
//             const ingredients = getIngredientquan(selectedRecipe.id, memberCount);
//             displayIngredients(ingredients);
//         }
//     });

//     function displayIngredients(ingredients) {
//         let table = document.createElement('table');
//         let thead = document.createElement('thead');
//         let tbody = document.createElement('tbody');
        
//         let headers = ['Name', 'Quantity', 'Unit'];
//         let headerRow = document.createElement('tr');
        
//         headers.forEach(headerText => {
//             let th = document.createElement('th');
//             th.textContent = headerText;
//             headerRow.appendChild(th);
//         });
        
//         thead.appendChild(headerRow);
//         table.appendChild(thead);
        
//         ingredients.forEach(ingredient => {
//             let row = document.createElement('tr');
            
//             Object.values(ingredient).forEach(text => {
//                 let td = document.createElement('td');
//                 td.textContent = text;
//                 row.appendChild(td);
//             });
            
//             tbody.appendChild(row);
//         });
        
//         table.appendChild(tbody);
        
//         let existingTable = document.querySelector('table');
//         if (existingTable) {
//             existingTable.remove();
//         }
        
//         document.body.appendChild(table);
//     }
// });
// document.addEventListener('DOMContentLoaded', function() {
//     const recipee = [
//         { id: 1, name: "Friedrice", ingredients: [
//             { name: "Rice", quantity: 1, unit: 'kg' },
//             { name: "Water", quantity: 1, unit: 'ml' },
//             { name: "vegetable oil", quantity: 1, unit: 'ml' },
//             { name: "garlic", quantity: 1, unit: 'count' },
//             { name: "onion", quantity: 1, unit: 'count' },
//             { name: "carrot", quantity: 1, unit: 'count' },
//             { name: "peas", quantity: 1, unit: 'count' },
//             { name: "egg", quantity: 1, unit: 'count' },
//             { name: "capsicum", quantity: 1, unit: 'count' },
//             { name: "salt", quantity: 1, unit: 'pinch' },
//             { name: "pepper", quantity: 1, unit: 'g' }
//         ] },
//         { id: 2, name: "Noodles", ingredients: [
//             { name: "Noodles", quantity: 1, unit: 'kg' },
//             { name: "Water", quantity: 1, unit: 'ml' },
//             { name: "Oil", quantity: 1, unit: 'ml' },
//             { name: "ginger", quantity: 1, unit: 'count' },
//             { name: "onion", quantity: 1, unit: 'count' },
//             { name: "carrot", quantity: 1, unit: 'count' },
//             { name: "peas", quantity: 1, unit: 'count' },
//             { name: "egg", quantity: 1, unit: 'count' },
//             { name: "capsicum", quantity: 1, unit: 'count' },
//             { name: "salt", quantity: 1, unit: 'pinch' },
//             { name: "pepper", quantity: 1, unit: 'g' }
//         ]}
//     ];

//     const recipeNames = recipee.map(item => item.name);
//     console.log(recipeNames);

//     function getIngredientquan(id, member2) {
//         let ingredients = recipee.find(item => item.id === id).ingredients;
//         if (member2 === 1) {
//             return ingredients;
//         } else {
//             return ingredients.map(item => ({
//                 ...item,
//                 quantity: item.quantity * member2
//             }));
//         }
//     }

//     const select = document.getElementById("recipe");
//     recipeNames.forEach(recipeName => {
//         const option = document.createElement('option');
//         option.text = recipeName;
//         option.value = recipeName;
//         select.appendChild(option);
//     });

//     document.querySelector('form').addEventListener('submit', function(event) {
//         event.preventDefault();
//         const selectedRecipeName = select.value;
//         const selectedRecipe = recipee.find(item => item.name === selectedRecipeName);
//         const memberCount = parseInt(document.getElementById('member').value, 10);
        
//         if (selectedRecipe && memberCount > 0) {
//             const ingredients = getIngredientquan(selectedRecipe.id, memberCount);
//             displayIngredients(ingredients);
//         }
//     });

//     function displayIngredients(ingredients) {
//         let table = document.createElement('table');
//         let thead = document.createElement('thead');
//         let tbody = document.createElement('tbody');
        
//         let headers = ['Name', 'Quantity', 'Unit'];
//         let headerRow = document.createElement('tr');
        
//         headers.forEach(headerText => {
//             let th = document.createElement('th');
//             th.textContent = headerText;
//             headerRow.appendChild(th);
//         });
        
//         thead.appendChild(headerRow);
//         table.appendChild(thead);
        
//         ingredients.forEach(ingredient => {
//             let row = document.createElement('tr');
            
//             Object.values(ingredient).forEach(text => {
//                 let td = document.createElement('td');
//                 td.textContent = text;
//                 row.appendChild(td);
//             });
            
//             tbody.appendChild(row);
//         });
        
//         table.appendChild(tbody);
        
//         let existingTable = document.querySelector('table');
//         if (existingTable) {
//             existingTable.remove();
//         }
        
//         document.body.appendChild(table);
//     }
// });
document.addEventListener('DOMContentLoaded', function() {
    const recipee = [
        { id: 1, name: "Friedrice", ingredients: [
            { name: "Rice", quantity: 1, unit: 'kg' },
            { name: "Water", quantity: 1, unit: 'ml' },
            { name: "vegetable oil", quantity: 1, unit: 'ml' },
            { name: "garlic", quantity: 1, unit: 'count' },
            { name: "onion", quantity: 1, unit: 'count' },
            { name: "carrot", quantity: 1, unit: 'count' },
            { name: "peas", quantity: 1, unit: 'count' },
            { name: "egg", quantity: 1, unit: 'count' },
            { name: "capsicum", quantity: 1, unit: 'count' },
            { name: "salt", quantity: 1, unit: 'pinch' },
            { name: "pepper", quantity: 1, unit: 'g' }
        ] },
        { id: 2, name: "Noodles", ingredients: [
            { name: "Noodles", quantity: 1, unit: 'kg' },
            { name: "Water", quantity: 1, unit: 'ml' },
            { name: "Oil", quantity: 1, unit: 'ml' },
            { name: "ginger", quantity: 1, unit: 'count' },
            { name: "onion", quantity: 1, unit: 'count' },
            { name: "carrot", quantity: 1, unit: 'count' },
            { name: "peas", quantity: 1, unit: 'count' },
            { name: "egg", quantity: 1, unit: 'count' },
            { name: "capsicum", quantity: 1, unit: 'count' },
            { name: "salt", quantity: 1, unit: 'pinch' },
            { name: "pepper", quantity: 1, unit: 'g' }
        ]}
    ];

    const recipeNames = recipee.map(item => item.name);

    function getIngredientquan(id, member2) {
        let ingredients = recipee.find(item => item.id === id).ingredients;
        if (member2 === 1) {
            return ingredients;
        } else {
            return ingredients.map(item => ({
                ...item,
                quantity: item.quantity * member2
            }));
        }
    }

    const select = document.getElementById("recipe");
    recipeNames.forEach(recipeName => {
        const option = document.createElement('option');
        option.text = recipeName;
        option.value = recipeName;
        select.appendChild(option);
    });

    document.querySelector('form').addEventListener('submit', function(event) {
        event.preventDefault();
        const selectedRecipeName = select.value;
        const selectedRecipe = recipee.find(item => item.name === selectedRecipeName);
        const memberCount = parseInt(document.getElementById('member').value, 10);
        
        if (selectedRecipe && memberCount > 0) {
            const ingredients = getIngredientquan(selectedRecipe.id, memberCount);
            localStorage.setItem('ingredients', JSON.stringify(ingredients));
            window.location.href = 'getrecipe.html';
        }
    });
    // function sendIngredientsToBackend(recipeName, ingredients) {
    //     fetch('http://localhost:4000/recipe/get-single-recipe/66712ba638aa63649e3d5152', {
    //         method: 'GET',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify({ recipeName, ingredients })
    //     })
    //     .then(response => response.json())
    //     .then(data => {
    //         console.log('Success:', data);
    //         window.location.href = 'recipe.html';
    //     })
    //     .catch((error) => {
    //         console.error('Error:', error);
    //     });
    // }
const urlParams = new URLSearchParams(window.location.search);
const taskid = urlParams.get('taskid');
console.log('taskid:', taskid); 
async function sendIngredientsToBackend(recipeName, ingredients) {
    try {
        const response = await fetch(`http://localhost:4000/recipe/get-single-recipe/${taskid}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Success:', data);
        // Assuming you want to redirect after fetching data
        window.location.href = 'recipe.html';
    } catch (error) {
        console.error('Error:', error.message);
    }
}

});
