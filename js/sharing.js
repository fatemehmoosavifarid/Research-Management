
const shareForm = document.getElementById("shareForm");

const ownerEmail = "owner@example.com";


// نمایش اشتراک‌گذاری‌های من
function displayMyShares() {

    const mySharesList = document.getElementById("mySharesList");
    const mySharesMessage = document.getElementById("mySharesMessage");

    const shares = JSON.parse(localStorage.getItem("shares")) || [];

    mySharesList.innerHTML = "";

    if (shares.length === 0) {
        mySharesMessage.textContent = "هنوز مقاله‌ای به اشتراک نگذاشته‌اید.";
        return;
    }

    mySharesMessage.textContent = "";

    shares.forEach((share, index) => {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = share.articleTitle;

        const emailCell = document.createElement("td");
        emailCell.textContent = share.recipientEmail;

        const dateCell = document.createElement("td");
        dateCell.textContent = share.date;

        const actionCell = document.createElement("td");

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "لغو اشتراک‌گذاری";

        cancelButton.addEventListener("click", function() {
            cancelShare(index);
        });

        actionCell.appendChild(cancelButton);

        row.appendChild(titleCell);
        row.appendChild(emailCell);
        row.appendChild(dateCell);
        row.appendChild(actionCell);

        mySharesList.appendChild(row);
    });
}


// لغو اشتراک‌گذاری
function cancelShare(index) {

    const confirmCancel = confirm(
        "آیا از لغو اشتراک‌گذاری این مقاله مطمئن هستید؟"
    );

    if (!confirmCancel) return;

    let shares = JSON.parse(localStorage.getItem("shares")) || [];

    shares.splice(index, 1);

    localStorage.setItem("shares", JSON.stringify(shares));

    displayMyShares();

    alert("اشتراک‌گذاری با موفقیت لغو شد.");
}


// ثبت اشتراک‌گذاری جدید
shareForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const articleTitle =
        document.getElementById("articleTitle").value.trim();

    const recipientEmail =
        document.getElementById("recipientEmail").value.trim().toLowerCase();

    const includeSummary =
        document.getElementById("includeSummary").checked;

    const includeNotes =
        document.getElementById("includeNotes").checked;

    const message = document.getElementById("shareMessage");

    if (recipientEmail === ownerEmail) {
        message.textContent =
            "امکان اشتراک‌گذاری مقاله با خودتان وجود ندارد.";
        return;
    }

    let shares = JSON.parse(localStorage.getItem("shares")) || [];

    const alreadyShared = shares.some(function(share) {
        return share.articleTitle === articleTitle &&
               share.recipientEmail === recipientEmail;
    });

    if (alreadyShared) {
        message.textContent =
            "این مقاله قبلاً با این شخص به اشتراک گذاشته شده است.";
        return;
    }

    const summary = includeSummary
        ? localStorage.getItem("articleSummary") || ""
        : "";

    const notes = includeNotes
        ? localStorage.getItem("articleNotes") || ""
        : "";

    const newShare = {
        articleTitle: articleTitle,
        recipientEmail: recipientEmail,
        summary: summary,
        notes: notes,
        date: new Date().toLocaleDateString("fa-IR")
    };

    shares.push(newShare);

    localStorage.setItem("shares", JSON.stringify(shares));

    message.textContent = "مقاله با موفقیت به اشتراک گذاشته شد.";

    shareForm.reset();

    displayMyShares();
});


// نمایش اولیه هنگام باز شدن صفحه
displayMyShares();
