document.addEventListener('DOMContentLoaded', function() {
    const ingredients = JSON.parse(localStorage.getItem('ingredients'));
    const ingredientList = document.getElementById('ingredient-list');

    ingredients.forEach(ingredient => {
        let row = document.createElement('tr');
        let nameCell = document.createElement('td');
        let quantityCell = document.createElement('td');
        let unitCell = document.createElement('td');

        nameCell.textContent = ingredient.name;
        quantityCell.textContent = ingredient.quantity;
        unitCell.textContent = ingredient.unit;

        row.appendChild(nameCell);
        row.appendChild(quantityCell);
        row.appendChild(unitCell);

        ingredientList.appendChild(row);
    });
});
