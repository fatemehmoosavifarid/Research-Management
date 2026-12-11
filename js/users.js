
// جست‌وجوی کاربران
function searchUsers() {
    const searchText = document
        .getElementById("userSearch")
        .value.toLowerCase();

    const rows = document.querySelectorAll("#userList tr");
    let count = 0;

    rows.forEach(function(row) {
        const name = row.cells[0].textContent.toLowerCase();
        const email = row.cells[1].textContent.toLowerCase();

        if (name.includes(searchText) || email.includes(searchText)) {
            row.style.display = "";
            count++;
        } else {
            row.style.display = "none";
        }
    });

    document.getElementById("userMessage").textContent =
        count + " کاربر پیدا شد.";
}

// تغییر وضعیت کاربر
function toggleUser(button) {
    const row = button.closest("tr");
    const statusCell = row.querySelector(".user-status");

    if (statusCell.textContent.trim() === "فعال") {
        statusCell.textContent = "مسدود";
        button.textContent = "فعال کردن";
    } else {
        statusCell.textContent = "فعال";
        button.textContent = "مسدود کردن";
    }

    document.getElementById("userMessage").textContent =
        "وضعیت کاربر تغییر کرد.";
}
