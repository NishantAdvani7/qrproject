localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")
let btn=document.getElementById("btn").addEventListener("click",async(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let pass=document.getElementById("password").value;


    let checking=await fetch("/loginUser",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({email,pass})
    })

    let res=await checking.json();
    if(res.conform){
        document.cookie=`check=${res.checked}`
        location.href=res.change;
    }
})