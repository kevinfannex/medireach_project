document.addEventListener("DOMContentLoaded", loadPharmacies);

function loadPharmacies(){
 fetch(`${BASE_URL}/pharmacies`)
 .then(r=>r.json())
 .then(data=>{
  const table=document.getElementById("pharmacyTable");
  table.innerHTML="";
  data.forEach(p=>{
   table.innerHTML+=`
    <tr>
     <td>${p.id}</td>
     <td>${p.name}</td>
     <td>${p.address}</td>
     <td>${p.contactNumber}</td>
    </tr>`;
  });
 });
}

function addPharmacy(){
 const name=document.getElementById("name").value.trim();
 const address=document.getElementById("address").value.trim();
 const contactNumber=document.getElementById("contactNumber").value.trim();

 if(!name||!address||!contactNumber){
  alert("Fill all fields"); return;
 }

 fetch(`${BASE_URL}/pharmacies`,{
  method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({name,address,contactNumber})
 }).then(()=>{
  loadPharmacies();
  name.value=address.value=contactNumber.value="";
 });
}
