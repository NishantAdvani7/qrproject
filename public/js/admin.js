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

        if(res.conform){
            document.getElementById("editSignup").style.display="none";
            document.getElementById('overlay').style.display = "none";
        }

        let empInfo=document.getElementById("empInfo");
        for(let i=0;i<res.employees.length;i++){

            empInfo.innerHTML+=`<tr>
                    <td>${res.employees[i].empname}</td>
                    <td>${res.employees[i].empemail}</td>
                    <td>${res.employees[i].emppassword}</td>
                    <td>
                        <button class="btn edit" onclick="showEditPopup()">Edit</button>
                        <button class="btn delete" onclick="showDeletePopup()">Delete</button>
                    </td>
                </tr>`
            
        }
  }catch(err){
    alert("some error come")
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


let sendBtn=document.getElementById("sendBtn").addEventListener("click",async(e)=>{
    e.preventDefault();
    let name=document.getElementById("Name").value;
    let email=document.getElementById("Email").value;
    let pass=document.getElementById("Password").value;
    let email1=document.getElementById("Email1").value;

    let updateData=await fetch("/updatedata",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({name,email,pass,email1})
    })

    let update=await updateData.json();
    if(update.updated){
        alert("Employee information updated")
    }
})

let deleteBtn=document.getElementById("deleteBtn").addEventListener("click",async(e)=>{
    e.preventDefault();

    let emailDelete=document.getElementById("emailDelete").value;

    let deleteEmp=await fetch("/deleteEmp",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({emailDelete})
    })
    let empDelete=await deleteEmp.json();
    if(empDelete.delete){
        alert("deleted successfully")
        location.reload();
    }
})

