
async function check() {
    let response = await fetch("http://localhost:9000/data", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       
        
    });

    let result = await response.json();
    document.cookie=`check=${result.check}`
};

check();
// window.addEventListener("load",(e)=>{
//     localStorage.removeItem("run")
// })