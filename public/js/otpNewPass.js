let btn=document.getElementById("btn").addEventListener("click",async (e)=>{
    let otp=document.getElementById("otp").value;
    let yo=localStorage.getItem("yo");

    let check=await fetch("/checkingOtp",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({otp,yo})
    })

    let result=await check.json();
    if(result.conform){
        localStorage.removeItem("yo");
        location.href=result.change;
    }
})