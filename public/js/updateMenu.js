function generateTable() {
    let entryCount = document.getElementById('entry-count').value.trim();
    let tableBody = document.getElementById('table-body');

    tableBody.innerHTML = ''; // Clear existing rows

    if (!entryCount || isNaN(entryCount) || entryCount <= 0) {
        alert("❌ Please enter a valid number of entries.");
        return;
    }

    for (let i = 0; i < entryCount; i++) {
        let row = `<tr>
            <td><input type='text' class='category' placeholder='Category Name' required></td>
            <td><input type='text' class='subcategory' placeholder='Subcategory Name' required></td>
            <td><input type='text' class='item_name' placeholder='Item Name' required></td>
            <td><input type='number' class='price' placeholder='Price' min='0' step='0.01' required></td>
        </tr>`;
        tableBody.insertAdjacentHTML('beforeend', row);
    }
}

// Event listener for the submit button
document.querySelector('.submit-btn').addEventListener('click', async (e) => {
    e.preventDefault();

    // Get the hotel name
    let hotelName = document.getElementById('hotel-name').value.trim();
    if (!hotelName) {
        alert("❌ Please enter the hotel name.");
        return;
    }

    // Collect data from the table
    let rows = document.querySelectorAll("#table-body tr");
    let dataArray = [];

    rows.forEach(row => {
        let category = row.querySelector('.category')?.value.trim();
        let subcategory = row.querySelector('.subcategory')?.value.trim();
        let itemName = row.querySelector('.item_name')?.value.trim();
        let price = row.querySelector('.price')?.value.trim();

        console.log("📌 Row Data:", { category, subcategory, itemName, price });

        if (!category || !subcategory || !itemName || price === "" || isNaN(price)) {
            console.error("❌ Skipping Invalid Row:", { category, subcategory, itemName, price });
            return;
        }

        dataArray.push({ 
            category, 
            subcategory, 
            itemName, 
            price: Number(price)
        });
    });

    if (dataArray.length === 0) {
        alert("❌ No valid data to submit.");
        return;
    }

    try {
        // Send data to the server using fetch
        const response = await fetch("/updateItem", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ hotelName, items: dataArray }) // Include hotel name and items
        });
        document.getElementById('hotel-name').value = '';
        document.getElementById('entry-count').value = '';
        document.getElementById('table-body').innerHTML = '';

    } catch (error) {
        console.error("❌ Fetch Error:", error);
        alert("❌ Failed to save data! Check console for details.");
    }
});
