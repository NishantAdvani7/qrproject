  document.getElementById('editSignup').style.display = 'block';
  document.getElementById('overlay').style.display = 'block';


let send=document.getElementById("send").addEventListener("click", async(e)=>{
    e.preventDefault();
    try{

        
        let email=document.getElementById("email").value;
        let password=document.getElementById("password").value;
        let hotel=document.getElementById("hotel").value;


        let dataSend=await fetch("/sendData",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email,password,hotel})
        })

        let res=await dataSend.json();
        console.log(res)
        if(res.conform){
            document.getElementById("editSignup").style.display="none";
            document.getElementById('overlay').style.display = "none";
        }
  }catch(err){
    console.log("data not send")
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

