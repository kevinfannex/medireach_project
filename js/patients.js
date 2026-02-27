document.addEventListener("DOMContentLoaded", loadPatients);

/* ---------- LOAD PATIENTS ---------- */
function loadPatients(){
    fetch(`${BASE_URL}/patients`)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("patientsTable");
            table.innerHTML = "";

            data.forEach(p => {
                table.innerHTML += `
                    <tr class="border-b text-center">
                        <td class="py-2">${p.id}</td>
                        <td>${p.fullName}</td>
                        <td>${p.age}</td>
                        <td>${p.gender}</td>
                        <td>${p.contactNumber}</td>
                        <td>${p.address}</td>
                    </tr>
                `;
            });
        });
}

/* ---------- ADD PATIENT ---------- */
function addPatient(){
    const fullName = document.getElementById("fullName").value.trim();
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value.trim();
    const contactNumber = document.getElementById("contactNumber").value.trim();
    const address = document.getElementById("address").value.trim();

    // REQUIRED VALIDATION
    if(!fullName || !age || !gender || !contactNumber || !address){
        alert("❗ Please fill all required fields");
        return;
    }

    const patient = {
        fullName,
        age,
        gender,
        contactNumber,
        address
    };

    fetch(`${BASE_URL}/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patient)
    })
        .then(res => {
            if(!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            loadPatients();

            // Clear form
            fullName.value = "";
            age.value = "";
            gender.value = "";
            contactNumber.value = "";
            address.value = "";
        })
        .catch(() => alert("❌ Error adding patient"));
}
