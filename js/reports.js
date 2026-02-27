document.addEventListener("DOMContentLoaded", async()=>{
 const p=await fetch(`${BASE_URL}/patients`).then(r=>r.json());
 const ph=await fetch(`${BASE_URL}/pharmacies`).then(r=>r.json());
 const l=await fetch(`${BASE_URL}/labs`).then(r=>r.json());
 const b=await fetch(`${BASE_URL}/bills`).then(r=>r.json());

 pc.textContent=p.length;
 phc.textContent=ph.length;
 lc.textContent=l.length;
 bc.textContent=b.length;

 let revenue=0,pt={},phm={};

 b.forEach(x=>{
  revenue+=Number(x.amount);
  pt[x.patient.fullName]=(pt[x.patient.fullName]||0)+Number(x.amount);
  phm[x.pharmacy.name]=(phm[x.pharmacy.name]||0)+Number(x.amount);
 });

 rev.textContent=`₹${revenue}`;

 Object.entries(pt).forEach(([k,v])=>{
  patientReport.innerHTML+=`<tr><td>${k}</td><td>₹${v}</td></tr>`;
 });

 Object.entries(phm).forEach(([k,v])=>{
  pharmacyReport.innerHTML+=`<tr><td>${k}</td><td>₹${v}</td></tr>`;
 });
});
