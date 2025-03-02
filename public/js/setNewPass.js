localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")
let btn=document.getElementById("btn").addEventListener("click",async (e)=>{
    e.preventDefault();


    let pass=document.getElementById("pass").value;
    let conPass=document.getElementById("conformPass").value;

    if(pass!=conPass){

        let message=document.getElementById("message");
        let p=document.createElement("p");
        p.setAttribute("id","mess")
        p.textContent="\nPassword and conform password does not match";
        message.appendChild(p);

    }else{
        let p1=document.getElementById("mess");
        let pcheck=p1??"empty"
        if(pcheck!="empty"){
            p1.style.display="none";
        }

        let modify=localStorage.getItem("super");

        let changePass=await fetch("/changePass",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({pass,modify})
        })

        let result=await changePass.json();
        if(result.conform){
            location.href=result.change
        }
    }
})