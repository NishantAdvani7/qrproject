
// document.addEventListener('DOMContentLoaded', () => {
//     document.querySelector('.submit-btn').addEventListener('click', submitData(e));
// });

function generateTable() {
    let entryCount = document.getElementById('entry-count').value.trim();
    let tableBody = document.getElementById('table-body');

    tableBody.innerHTML = '';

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

 document.querySelector('.submit-btn').addEventListener('click', async (e)=>{

      e.preventDefault();
    let rows = document.querySelectorAll("#table-body tr");
    let dataArray = [];

    rows.forEach(row => {
        let category = row.querySelector('.category')?.value.trim();
        let subcategory = row.querySelector('.subcategory')?.value.trim();
        let itemName = row.querySelector('.item-name')?.value.trim();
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
            price: parseFloat(price)
        });
    });

    if (dataArray.length === 0) {
        alert("❌ No valid data to submit.");
        return;
    }

     console.log("🚀 Final Data Sent:", JSON.stringify({ items: dataArray }));

     
 })

    // try {
    //     const response = await fetch("http://localhost:5000/submit-data", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({ items: dataArray })
    //     });

    //     if (!response.ok) {
    //         throw new Error(`Server error: ${response.status} - ${response.statusText}`);
    //     }

    //     const result = await response.json();
    //     console.log("✅ Server Response:", result);

    //     alert("✅ Data saved successfully!");
    // } catch (error) {
    //     console.error("❌ Fetch Error:", error);
    //     alert("❌ Failed to save data! Check console for details.");
    // }

