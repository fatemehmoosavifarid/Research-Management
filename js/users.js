
async function displayUsers() {
    const userList = document.getElementById("userList");

    try {
        const response = await fetch("/api/users/list/");

        if (!response.ok) {
            throw new Error("خطا در دریافت کاربران");
        }

        const data = await response.json();
        const users = data.users || [];

        userList.innerHTML = "";

        users.forEach(user => {
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = user.fullName;

            const emailCell = document.createElement("td");
            emailCell.textContent = user.email;

            const roleCell = document.createElement("td");
            roleCell.textContent = user.role;

            const statusCell = document.createElement("td");
            statusCell.className = "user-status";
            statusCell.textContent = user.status || "فعال";

            const actionCell = document.createElement("td");

            const toggleButton = document.createElement("button");
            toggleButton.textContent =
                statusCell.textContent === "فعال" ? "مسدود کردن" : "فعال کردن";

            toggleButton.addEventListener("click", () => toggleUser(user.id));

            actionCell.appendChild(toggleButton);

            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(roleCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);

            userList.appendChild(row);
        });

        searchUsers();

    } catch (error) {
        console.error(error);
        document.getElementById("userMessage").textContent =
            "دریافت اطلاعات کاربران با خطا مواجه شد.";
    }
}


function searchUsers() {
    const searchText = document
        .getElementById("userSearch")
        .value.toLowerCase();

    const rows = document.querySelectorAll("#userList tr");
    let count = 0;

    rows.forEach(row => {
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


async function toggleUser(userId) {
    try {
        const response = await fetch(`/api/users/${userId}/toggle/`, {
            method: "PUT"
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.error || "تغییر وضعیت انجام نشد.");
            return;
        }

        document.getElementById("userMessage").textContent =
            "وضعیت کاربر تغییر کرد.";

        displayUsers();

    } catch (error) {
        document.getElementById("userMessage").textContent =
            "ارتباط با سرور برقرار نشد.";
    }
}


document.getElementById("userSearch").addEventListener("input", searchUsers);

displayUsers();
