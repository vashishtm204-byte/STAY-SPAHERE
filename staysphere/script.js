// ================= STUDENT LOGIN =================

const studentLoginBtn = document.getElementById("studentLoginBtn");

if (studentLoginBtn) {
    studentLoginBtn.addEventListener("click", function (event) {
        event.preventDefault();

        const emailInput = document.querySelector('input[type="email"]');
        const passwordInput = document.querySelector('input[type="password"]');

        const email = emailInput ? emailInput.value.trim() : "";
        const password = passwordInput ? passwordInput.value.trim() : "";

        if (email === "" || password === "") {
            alert("Please enter your email and password.");
            return;
        }

        // Frontend demo login
        window.location.href = "student-home.html";
    });
}


// ================= PG SEARCH =================

const pgSearch = document.getElementById("pgSearch");
const searchBtn = document.getElementById("searchBtn");

function searchPGs() {
    if (!pgSearch) return;

    const searchText = pgSearch.value.toLowerCase().trim();
    const pgCards = document.querySelectorAll(".pg-card");

    pgCards.forEach(function (card) {
        const cardText = card.innerText.toLowerCase();
        card.style.display = cardText.includes(searchText) ? "" : "none";
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", searchPGs);
}

if (pgSearch) {
    pgSearch.addEventListener("keyup", function (event) {
        if (event.key === "Enter") {
            searchPGs();
        }
    });
}
document.getElementById("studentLoginBtn").addEventListener("click", function () {

    window.location.href = "role-selection.html";

});
