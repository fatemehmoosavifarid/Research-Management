const shareForm = document.getElementById("shareForm");

shareForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const articleId = 101;
    const ownerId = 1;

    const recipientEmail = document.getElementById("recipientEmail").value.trim().toLowerCase();
    const includeSummary = document.getElementById("includeSummary").checked;
    const includeNotes = document.getElementById("includeNotes").checked;
    const message = document.getElementById("shareMessage");

    const usersResponse = await fetch("/api/users/list/");
    const usersData = await usersResponse.json();

    const recipient = usersData.users.find(user => user.email === recipientEmail);

    if (!recipient) {
        message.textContent = "کاربری با این ایمیل پیدا نشد.";
        return;
    }

    const permission = includeNotes ? "summary_notes" : "summary";

    const response = await fetch("/api/shares/create/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            articleId: articleId,
            ownerId: ownerId,
            recipientId: recipient.id,
            permission: permission
        })
    });

    const result = await response.json();

    message.textContent = result.message || result.error;

    if (response.ok) {
        shareForm.reset();
        displayMyShares();
    }
});


async function displayMyShares() {
    const response = await fetch("/api/shares/list/");
    const data = await response.json();

    const mySharesList = document.getElementById("mySharesList");
    const mySharesMessage = document.getElementById("mySharesMessage");

    mySharesList.innerHTML = "";

    const myShares = data.shares.filter(share => share.ownerId === 1);

    if (myShares.length === 0) {
        mySharesMessage.textContent = "هنوز مقاله‌ای به اشتراک نگذاشته‌اید.";
        return;
    }

    mySharesMessage.textContent = "";

    myShares.forEach(share => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = "مقاله شماره " + share.articleId;

        const recipientCell = document.createElement("td");
        recipientCell.textContent = share.recipientId;

        const dateCell = document.createElement("td");
        dateCell.textContent = "-";

        const actionCell = document.createElement("td");
        actionCell.textContent = "ثبت شده";

        row.append(titleCell, recipientCell, dateCell, actionCell);
        mySharesList.appendChild(row);
    });
}


displayMyShares();