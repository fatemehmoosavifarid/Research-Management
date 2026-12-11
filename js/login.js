
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (email === "" || password === "") {
        message.textContent = "لطفاً تمام فیلدها را پر کنید.";
        message.style.color = "red";
        return;
    }

    message.textContent = "ورود آزمایشی موفق بود.";
    message.style.color = "green";

    window.location.href = "researcher-dashboard.html";
});
