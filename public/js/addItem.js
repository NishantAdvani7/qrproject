
function generateTable() {
    let entryCount = document.getElementById('entry-count').value;
    let tableBody = document.getElementById('table-body');
    tableBody.innerHTML = '';

    for (let i = 0; i < entryCount; i++) {
        let row = `<tr>
            <td><input type='text' placeholder='Category'></td>
            <td><input type='text' placeholder='Subcategory'></td>
            <td><input type='text' placeholder='Item Name'></td>
            <td><input type='number' placeholder='Price'></td>
        </tr>`;
        tableBody.innerHTML += row;
    }
}
