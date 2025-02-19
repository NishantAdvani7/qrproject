
async function check() {
    let response = await fetch("/data", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       
        
    });


    let result = await response.json();
    document.cookie=`check=${result.check}`
    let data=document.cookie.split("=")[1];

    if(data){

        let signUpLogin=document.getElementsByClassName("signUpLogin");
        let hide=[...signUpLogin].map((n)=>{
            n.style.display="none";
        })
        try{
                let store = [];
                let links = ["/", "/aboutUs", "/feedback", "/admin", "#"];
                let labels = ["Home", "About", "Feedback", "Admin", "Sign out"];

                for (let i = 0; i < 5; i++) {
                    let a = document.createElement("a");
                    let li = document.createElement("li");

                    li.textContent = labels[i]; 
                    li.setAttribute("class", "pagess"); 

                    a.setAttribute("href", links[i]);
                    a.setAttribute("class", "nav-link"); 

                    a.appendChild(li); 
                    store.push(a); 
                }

                let pages = document.getElementById("pages");
                store.forEach((page) => {
                    pages.appendChild(page);
                });
            }catch(err){
                console.log(err);
            }
            
         } 
    else{
            let signUpLogin=document.getElementsByClassName("signUpLogin");
            let hide=[...signUpLogin].map((n)=>{
                    n.style.display="inline-block";
            })
        }
    
}

check();
// window.addEventListener("load",(e)=>{
//     localStorage.removeItem("run")
// })
