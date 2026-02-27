document.addEventListener("DOMContentLoaded", () => {
    loadPatients();
    loadPharmacies();
    loadBills();
});

function loadPatients(){
 fetch(`${BASE_URL}/patients`)
 .then(r=>r.json())
 .then(d=>{
  patientSelect.innerHTML='<option value="">Select Patient</option>';
  d.forEach(p=>patientSelect.innerHTML+=`<option value="${p.id}">${p.fullName}</option>`);
 });
}

function loadPharmacies(){
 fetch(`${BASE_URL}/pharmacies`)
 .then(r=>r.json())
 .then(d=>{
  pharmacySelect.innerHTML='<option value="">Select Pharmacy</option>';
  d.forEach(p=>pharmacySelect.innerHTML+=`<option value="${p.id}">${p.name}</option>`);
 });
}

function createBill(){
 const patientId=patientSelect.value;
 const pharmacyId=pharmacySelect.value;
 const amount=amount.value.trim();
 const billDetails=billDetails.value.trim();

 if(!patientId||!pharmacyId||!amount||!billDetails){
  alert("Fill all fields"); return;
 }

 fetch(`${BASE_URL}/bills?patientId=${patientId}&pharmacyId=${pharmacyId}`,{
  method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({amount,billDetails})
 }).then(()=>loadBills());
}

function loadBills(){
 fetch(`${BASE_URL}/bills`)
 .then(r=>r.json())
 .then(data=>{
  billCards.innerHTML="";
  data.forEach(b=>{
   billCards.innerHTML+=`
    <div class="bill-card">
     <div class="flex justify-between mb-2">
      <b>Bill #${b.id}</b>
      <span id="status-${b.id}" class="text-xs px-2 py-1 rounded bg-gray-200">Not Verified</span>
     </div>
     <p><b>Patient:</b> ${b.patient.fullName}</p>
     <p><b>Pharmacy:</b> ${b.pharmacy.name}</p>
     <p class="mt-2 font-bold text-indigo-600">₹${b.amount}</p>
     <button onclick="verifyBill(${b.id})"
             class="mt-4 w-full bg-green-600 text-white py-2 rounded-xl">
        Verify Blockchain
     </button>
    </div>`;
  });
 });
}

function verifyBill(id){
 fetch(`${BASE_URL}/blockchain/verify`)
 .then(r=>r.json())
 .then(d=>{
  const s=document.getElementById(`status-${id}`);
  if(d.status==="SECURE"){
   s.textContent="SECURE";
   s.className="text-xs px-2 py-1 rounded bg-green-100 text-green-700";
  }else{
   s.textContent="TAMPERED";
   s.className="text-xs px-2 py-1 rounded bg-red-100 text-red-700";
  }
 });
}
