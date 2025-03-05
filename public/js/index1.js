localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")
async function check() {
    let response = await fetch("/data", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       
        
    });


    let result = await response.json();
    document.cookie=`check=${result.check}`
    localStorage.setItem("checkss",1);

    let checkss=localStorage.getItem("checkss");
    if(checkss==1){
        location.reload();
        window.stop();
        localStorage.removeItem("checkss");
    }
            
 } 

check();

(async()=>{
    let checking=await fetch("/conform",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        }
    });
    let result=await checking.json();
    if(result.conform){
        let pagess=document.getElementsByClassName("pagess");
        let copy=[...pagess].map((n)=>{
            n.style.display="block"
        })

        let hidden=document.getElementsByClassName("hidden");
        let copy1=[...hidden].map((n)=>{
            n.style.display="none"
        })
    }
})();

function toggleDrawer() {
    document.getElementById('drawer').classList.toggle('open');
}


// window.addEventListener("load",(e)=>{
//     localStorage.removeItem("run")
// })
