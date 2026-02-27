function verifyBlockchain() {
    fetch(`${BASE_URL}/blockchain/verify`)
        .then(res => res.json())
        .then(data => {
            const statusDiv = document.getElementById("blockchainStatus");
            statusDiv.classList.remove("hidden");

            if (data.status === "SECURE") {
                statusDiv.className =
                    "max-w-2xl mx-auto text-center text-green-700 bg-green-100 p-4 rounded mt-6";
            } else {
                statusDiv.className =
                    "max-w-2xl mx-auto text-center text-red-700 bg-red-100 p-4 rounded mt-6";
            }

            statusDiv.innerText = `${data.status}: ${data.message}`;
        })
        .catch(err => {
            alert("Error verifying blockchain");
            console.error(err);
        });
}
