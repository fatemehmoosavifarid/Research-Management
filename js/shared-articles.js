
function displaySharedArticles() {

    const sharedArticleList =
        document.getElementById("sharedArticleList");

    const emptyMessage =
        document.getElementById("emptyMessage");

    const shares =
        JSON.parse(localStorage.getItem("shares")) || [];

    sharedArticleList.innerHTML = "";

    if (shares.length === 0) {
        emptyMessage.textContent =
            "هنوز مقاله‌ای به اشتراک گذاشته نشده است.";
        return;
    }

    emptyMessage.textContent = "";

    shares.forEach(share => {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = share.articleTitle;

        const emailCell = document.createElement("td");
        emailCell.textContent = share.recipientEmail;

        const dateCell = document.createElement("td");
        dateCell.textContent = share.date;

        const summaryCell = document.createElement("td");
        summaryCell.textContent =
            share.summary || "خلاصه‌ای ثبت نشده است.";

        const notesCell = document.createElement("td");
        notesCell.textContent =
            share.notes || "یادداشتی ثبت نشده است.";

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        const statuses = [
            "در صف مطالعه",
            "در حال مطالعه",
            "تمام‌شده"
        ];

        statuses.forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value =
            share.myStatus || "در صف مطالعه";

        statusSelect.addEventListener("change", function() {

            share.myStatus = statusSelect.value;

            localStorage.setItem(
                "shares",
                JSON.stringify(shares)
            );

            emptyMessage.textContent =
                "وضعیت مطالعه ذخیره شد.";
        });

        statusCell.appendChild(statusSelect);

        row.appendChild(titleCell);
        row.appendChild(emailCell);
        row.appendChild(dateCell);
        row.appendChild(summaryCell);
        row.appendChild(notesCell);
        row.appendChild(statusCell);

        sharedArticleList.appendChild(row);
    });
}

displaySharedArticles();

