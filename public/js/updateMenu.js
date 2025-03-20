document.getElementById("numFields").addEventListener("input", function() {
    const container = document.getElementById("dynamicInputs");
    container.innerHTML = "";
    let num = parseInt(this.value);
    
    if (!isNaN(num) && num > 0) {
        for (let i = 0; i < num; i++) {
            let div = document.createElement("div");
            div.className = "input-group";
            
            let category = document.createElement("input");
            category.type = "text";
            category.className = "category";
            category.placeholder = "📁 Category";
            
            let subcategory = document.createElement("input");
            subcategory.type = "text";
            subcategory.className = "subcategory";
            subcategory.placeholder = "📂 Subcategory";
            
            let itemName = document.createElement("input");
            itemName.type = "text";
            itemName.className = "itemName";
            itemName.placeholder = "📌 Item Name";
            
            let price = document.createElement("input");
            price.type = "number";
            price.className = "price";
            price.placeholder = "💲 Price";
            
            div.appendChild(category);
            div.appendChild(subcategory);
            div.appendChild(itemName);
            div.appendChild(price);
            container.appendChild(div);
        }
    }
});
function sendData() {
    const hotelName = document.getElementById("hotelName").value;
    const inputs = document.querySelectorAll(".input-group");

    let categories = [];

    inputs.forEach(input => {
        let categoryName = input.querySelector(".category").value;
        let subcategoryName = input.querySelector(".subcategory").value;
        let itemName = input.querySelector(".itemName").value;
        let price = parseFloat(input.querySelector(".price").value);

        let category = categories.find(cat => cat.categoryName === categoryName);
        if (!category) {
            category = { categoryName, subcategories: [] };
            categories.push(category);
        }

        let subcategory = category.subcategories.find(sub => sub.subcategoryName === subcategoryName);
        if (!subcategory) {
            subcategory = { subcategoryName, items: [] };
            category.subcategories.push(subcategory);
        }

        subcategory.items.push({ itemName, price });
    });

    fetch("/submit_data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hotelName, categories })
    })
    .then(response => response.json())
    .then(data => alert(data.message))
    .catch(error => console.error("Error:", error));
}
