
async function check() {
    let response = await fetch("/data", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       
        
    });

    let result = await response.json();
    document.cookie=`check=${result.check}`

    if(result.success){
        let signUpLogin=document.getElementsByClassName("signUpLogin");
        let hide=[...signUpLogin].map((n)=>{
            n.style.display="none";
        })

        let store = [];
        for (let i = 1; i <= 5; i++) {
            let ul = document.createElement("li");
            store.push(ul);
        }
        store[0].textContent = "Home";
        store[1].textContent = "About";
        store[2].textContent = "Feedback";
        store[3].textContent = "Admin";
        store[4].textContent = "Sign out";

        store.forEach((set) => {
            set.setAttribute("class", "pagess");
        });

        let pages = document.getElementById("pages");
        store.forEach((page) => {
            pages.appendChild(page);
        });
    }else{
        let signUpLogin=document.getElementsByClassName("signUpLogin");
        let hide=[...signUpLogin].map((n)=>{
            n.style.display="inline-block";
        })
    }
};

check();
// window.addEventListener("load",(e)=>{
//     localStorage.removeItem("run")
// })
