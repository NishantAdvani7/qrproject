window.addEventListener("keypress", (e)=> {
    if(e.key=="q" || e.key=="Q"){
        localStorage.removeItem("check3")
        localStorage.removeItem("check1")
        localStorage.removeItem("check2")

        location.reload();
    }

    
});

window.addEventListener("keydown", function(e) {
    if (e.key === "F5") {
        e.preventDefault(); 
    } else if ((e.ctrlKey || e.metaKey) && e.key === "r") {
        e.preventDefault(); 
    }
});


let load=async()=>{
    let check3=localStorage.getItem("check3");
    let check4=check3??"empty";
    if(check4=="empty"){
        document.getElementById('editSignup').style.display = 'block';
        document.getElementById('overlay').style.display = 'block';
    }else{
        document.getElementById('editSignup').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
        
        try{

        
            let email=localStorage.getItem("check1")
            let hotel=localStorage.getItem("check2")


            let dataSend=await fetch("/check5",{
                method:"post",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({email,hotel})
            })

            let res=await dataSend.json();

            if(res.conform){
                document.getElementById("editSignup").style.display="none";
                document.getElementById('overlay').style.display = "none";
            }

            let empInfo=document.getElementById("empInfo");
            empInfo.innerHTML=" ";
            for(let i=0;i<res.employees.length;i++){

                empInfo.innerHTML+=`<tr>
                        <td>${res.employees[i].empname}</td>
                        <td>${res.employees[i].empemail}</td>
                        <td>${res.employees[i].emppassword}</td>
                        <td>
                            <button class="btn edit" onclick="showEditPopup('${res.employees[i]._id}')">Edit</button>
                            <button class="btn delete" onclick="showDeletePopup('${res.employees[i]._id}')">Delete</button>
                        </td>
                    </tr>`
                
            }
        }catch(err){
        alert("some error come")
        }
    }

   
}

load();
  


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
            localStorage.setItem("check1",btoa(email))
            localStorage.setItem("check2",btoa(hotel))
            localStorage.setItem("check3",1);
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
                        <button class="btn edit" onclick="showEditPopup('${res.employees[i]._id}')">Edit</button>
                        <button class="btn delete" onclick="showDeletePopup('${res.employees[i]._id}')">Delete</button>
                    </td>
                </tr>`
            
        }
  }catch(err){
    alert("some error come")
  }
})


    async function showEditPopup(id) {
        document.getElementById('editPopup').style.display = 'block';
        document.getElementById('overlay').style.display = 'block';

        let userData=await fetch("/empDataInfo",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({id})
        })


        let empinfo=await userData.json();


        empinfo.empInfo.map((n)=>{
            let name=document.getElementById("Name").value=`${n.empname}`;
            let email=document.getElementById("Email").value=`${n.empemail}`;
            let pass=document.getElementById("Password").value=`${n.emppassword}`;
            let email1=document.getElementById("Email1");
            email1.setAttribute("disabled",true);
            email1.value=`${n.empemail}`
        })

    }
    async function showDeletePopup(id) {
        document.getElementById('deletePopup').style.display = 'block';
        document.getElementById('overlay').style.display = 'block';



        let userData=await fetch("/empDataInfo",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({id})
        })


        let empinfo=await userData.json();


        empinfo.empInfo.map((n)=>{
            let email=document.getElementById("emailDelete").value=`${n.empemail}`;
        })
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
    let email1=document.getElementById("Email1");
    email1.removeAttribute("disabled");
    let Email1=email1.value

    let updateData=await fetch("/updatedata",{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({name,email,pass,Email1})
    })

    let update=await updateData.json();
    if(update.updated){
        alert("Employee information updated");
        document.getElementById('editPopup').style.display = 'none';
        document.getElementById('deletePopup').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
        load();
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

        document.getElementById('editPopup').style.display = 'none';
        document.getElementById('deletePopup').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
        load();
    }
})
