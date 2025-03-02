localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")
let btn=document.getElementById("btn").addEventListener("click",async(e)=>{
    e.preventDefault();

    try{
        let email=document.getElementById("Email").value;
        let checking=await fetch("/checkEmail",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email})
        })

        let res=await checking.json();

        if(res.checked){
            localStorage.removeItem("super1")
            localStorage.removeItem("super2")
            localStorage.removeItem("super3")
            localStorage.setItem("yo",res.yo);
            localStorage.setItem("super",res.email)
            location.href=res.change;
        }
    }catch(err){
        console.log(err);
    }
    
    // if(res.checked){
    //     localStorage.setItem("yo",res.yo);
    //     localStorage.setItem("user",res.email);
    // }
})