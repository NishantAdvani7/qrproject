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

            fetch("/save-category", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ hotelName, categories })
            })
            .then(response => response.json())
            .then(data => alert(data.message))
            .catch(error => console.error("Error:", error));
        }
