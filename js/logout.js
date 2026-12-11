
function logoutUser() {
    const confirmLogout = confirm(
        "آیا مطمئن هستید که می‌خواهید خارج شوید؟"
    );

    if (confirmLogout) {
        window.location.href = "../pages/login.html";
    }
}
