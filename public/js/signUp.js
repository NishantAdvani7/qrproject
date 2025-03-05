localStorage.removeItem("check3");
localStorage.removeItem("check1")
localStorage.removeItem("check2")
localStorage.removeItem("reloaded");
let username=document.getElementById("username");
let password=document.getElementById("password");

if((localStorage.getItem("super1")==null) || (localStorage.getItem("super2")==null) ){
   
}else{
    let userName=atob(localStorage.getItem("super1"));
    let pass=atob(localStorage.getItem("super2"));

    username.value=userName;
    password.value=pass;
}

