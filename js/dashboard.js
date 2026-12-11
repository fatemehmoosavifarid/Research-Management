

function displayArticles() {
    const recentArticles = document.getElementById("recentArticles");

    const articles = JSON.parse(localStorage.getItem("articles")) || [];
    const shares = JSON.parse(localStorage.getItem("shares")) || [];

    // نمایش تعداد مقاله‌های ثبت‌شده
    document.getElementById("totalArticles").textContent = articles.length;

    document.getElementById("waitingArticles").textContent =
        articles.filter(article => article.status === "در صف مطالعه").length;

    document.getElementById("readingArticles").textContent =
        articles.filter(article => article.status === "در حال مطالعه").length;

    document.getElementById("finishedArticles").textContent =
        articles.filter(article => article.status === "تمام‌شده").length;

    // تعداد مقالات اشتراک‌گذاری‌شده توسط پژوهشگر
    document.getElementById("sharedArticles").textContent = shares.length;

    // تعداد مقالات دریافت‌شده
    const currentUser = "fatemehmoosavifarid@gmail.com".trim().toLowerCase();

    const receivedShares = shares.filter(share =>
        (share.recipientEmail || "").trim().toLowerCase() === currentUser
    );

    document.getElementById("receivedArticles").textContent =
        receivedShares.length;

    // نمایش فهرست مقاله‌ها
    if (!recentArticles) return;

    recentArticles.innerHTML = "";

    if (articles.length === 0) {
        recentArticles.innerHTML = `
            <tr>
                <td colspan="4">هنوز مقاله‌ای ثبت نشده است.</td>
            </tr>
        `;
        return;
    }

    articles.slice().reverse().forEach(article => {
        const row = document.createElement("tr");

        [article.title, article.year, article.status].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "ویرایش";
        editButton.addEventListener("click", function() {
            editArticle(article.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";
        deleteButton.addEventListener("click", function() {
            deleteArticle(article.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        recentArticles.appendChild(row);
    });
}


function deleteArticle(id) {
    const confirmDelete = confirm("آیا از حذف این مقاله مطمئن هستید؟");

    if (!confirmDelete) return;

    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    articles = articles.filter(article => article.id !== id);

    localStorage.setItem("articles", JSON.stringify(articles));

    displayArticles();
}


function editArticle(id) {
    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    const article = articles.find(item => item.id === id);

    if (!article) return;

    const newTitle = prompt("عنوان جدید مقاله:", article.title);

    if (newTitle === null || newTitle.trim() === "") return;

    const newAuthors = prompt("نام نویسندگان:", article.authors);

    if (newAuthors === null || newAuthors.trim() === "") return;

    const newYear = prompt("سال انتشار:", article.year);

    if (newYear === null || newYear.trim() === "") return;

    const year = Number(newYear);

    if (!Number.isInteger(year) || year < 1900 || year > 2026) {
        alert("سال انتشار معتبر نیست.");
        return;
    }

    article.title = newTitle.trim();
    article.authors = newAuthors.trim();
    article.year = year;

    localStorage.setItem("articles", JSON.stringify(articles));

    displayArticles();

    alert("مقاله با موفقیت ویرایش شد.");
}


displayArticles();
