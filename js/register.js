
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    const message = document.getElementById("registerMessage");

    if (password !== confirmPassword) {
        message.textContent = "رمز عبور و تکرار آن یکسان نیستند.";
        message.style.color = "red";
        return;
    }

    message.textContent = "اطلاعات فرم معتبر است.";
    message.style.color = "green";
});
