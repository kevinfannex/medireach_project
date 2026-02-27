document.addEventListener("DOMContentLoaded", loadLabs);

function loadLabs(){
 fetch(`${BASE_URL}/labs`)
 .then(r=>r.json())
 .then(data=>{
  const table=document.getElementById("labsTable");
  table.innerHTML="";
  data.forEach(l=>{
   table.innerHTML+=`
    <tr>
     <td>${l.id}</td>
     <td>${l.name}</td>
     <td>${l.address}</td>
     <td>${l.contactNumber}</td>
    </tr>`;
  });
 });
}

function addLab(){
 const name=document.getElementById("labName").value.trim();
 const address=document.getElementById("location").value.trim();
 const contactNumber=document.getElementById("contactNumber").value.trim();

 if(!name||!address||!contactNumber){
  alert("Fill all fields"); return;
 }

 fetch(`${BASE_URL}/labs`,{
  method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({name,address,contactNumber})
 }).then(()=>{
  loadLabs();
  labName.value=location.value=contactNumber.value="";
 });
}
