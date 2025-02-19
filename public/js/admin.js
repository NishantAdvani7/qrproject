let data=document.cookie.split("=")[1];
    document.getElementById('editSignup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';


let send=document.getElementById("send").addEventListener("click", async(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;

    let dataSend=await fetch("/sendData",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({email,password})
    })

    let res=await dataSend.json();
    if((res.conform) && (data)){
        document.getElementById("editSignup").style.display="none";
        document.getElementById('overlay').style.display = "none";
    }
})


    function showEditPopup() {
        document.getElementById('editPopup').style.display = 'block';
        document.getElementById('overlay').style.display = 'block';
    }
    function showDeletePopup() {
        document.getElementById('deletePopup').style.display = 'block';
        document.getElementById('overlay').style.display = 'block';
    }
    function closePopup() {
        document.getElementById('editPopup').style.display = 'none';
        document.getElementById('deletePopup').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
    }

