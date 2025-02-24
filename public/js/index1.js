
async function check() {
    let response = await fetch("/data", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       
        
    });


    let result = await response.json();
    document.cookie=`check=${result.check}`
            
 } 

check();
// window.addEventListener("load",(e)=>{
//     localStorage.removeItem("run")
// })