function generateInputs() {
    const num = document.getElementById("numInput").value;
    const container = document.getElementById("inputContainer");
    container.innerHTML = ""; 

    for (let i = 0; i < num; i++) {
        const div = document.createElement("div");
        div.classList.add("input-group");
        div.innerHTML = `
            <input type="text" placeholder="ID">
            <input type="text" placeholder="Name">
            <input type="password" placeholder="Password">
        `;
        container.appendChild(div);
    }
}