localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")

function generateInputs() {
    const num = document.getElementById("numInput").value;
    const container = document.getElementById("inputContainer");
    container.innerHTML = ""; 

    for (let i = 0; i < num; i++) {
        const div = document.createElement("div");
        div.classList.add("input-group");
        div.innerHTML = `
            <input type="text" placeholder="Name" class="name">
            <input type="password" placeholder="Password" class="pass">
            <input type="email" placeholder="Email" class="email">
        `;
        container.appendChild(div);
    }
}

let btn1=document.getElementById("btn1").addEventListener("click",async (e)=>{
    e.preventDefault();

    let data=[];
    

    let names=document.getElementsByClassName("name");
    let emails=document.getElementsByClassName("email");
    let pass=document.getElementsByClassName("pass");
    let extraInput=document.getElementById("extraInput").value;
    let go=[...names].map((datas,index) => {

        data.push({
            name:datas.value,
            email:emails[index].value,
            password:pass[index].value
        })
        
    });

    try{
        let send=await fetch("/empDetails",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({data,extraInput})
        })

        let userShow=send.json();
        if(userShow.message){
            alert("your employee data is set");
        }


    }catch(err){
        console.log("data not send")
    }


    
})