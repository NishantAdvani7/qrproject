let btn=document.getElementById("btn").addEventListener("click",async(e)=>{
    e.preventDefault();
    
    let comapny=document.getElementById("companyName").value;
    let qrnum=document.getElementById("qrNum").value;

    let generate=await fetch("/generate",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({comapny,qrnum})
    })

    let result=await generate.json();
    let containers = document.getElementById("container1"); 
    let qrstore=[];
    let a=document.createElement("a");

    if (result.change) {
        containers.style.display = "block"; 
        let qr_container = document.getElementById("qr-container");
    
        result.store.forEach((n, index) => {
            let div = document.createElement("div"); 
            div.innerHTML = `<img class="qr-code" src="${n.qrcode}" alt="QR Code">
                            <a href="${n.qrcode}" download="table${index+1}">
                                <button class="btn">Download table ${index+1} QR</button>
                            </a>`;
            qr_container.insertAdjacentElement("afterbegin", div); 
            qrstore.push({ qrcode: n.qrcode, index: index + 1 });
        });
    
        
        let btn4 = document.createElement("button");
        btn4.className = "btn";
        btn4.textContent = "Download all QR Codes";
        btn4.setAttribute("id", "btn4");
        containers.appendChild(btn4);
    
        
        btn4.addEventListener("click", () => {
            qrstore.forEach((n) => {
                let a = document.createElement("a");
                a.href = n.qrcode;
                a.download = `table${n.index}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a); 
            });
        })
    }
})