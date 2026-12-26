
async function displayArticles() {
    const recentArticles = document.getElementById("recentArticles");

    try {
        const [articlesResponse, sharesResponse] = await Promise.all([
            fetch("/api/articles/list/"),
            fetch("/api/shares/list/")
        ]);

        if (!articlesResponse.ok || !sharesResponse.ok) {
            throw new Error("خطا در دریافت اطلاعات");
        }

        const articlesData = await articlesResponse.json();
        const sharesData = await sharesResponse.json();

        const articles = articlesData.articles || [];
        const shares = sharesData.shares || [];

        document.getElementById("totalArticles").textContent = articles.length;

        document.getElementById("waitingArticles").textContent =
            articles.filter(article => article.status === "در صف مطالعه").length;

        document.getElementById("readingArticles").textContent =
            articles.filter(article => article.status === "در حال مطالعه").length;

        document.getElementById("finishedArticles").textContent =
            articles.filter(article => article.status === "تمام‌شده").length;

        document.getElementById("sharedArticles").textContent =
            shares.filter(share => share.ownerId === 1).length;

        document.getElementById("receivedArticles").textContent =
            shares.filter(share => share.recipientId === 1).length;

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
            editButton.addEventListener("click", () => editArticle(article));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "حذف";
            deleteButton.addEventListener("click", () => deleteArticle(article.id));

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            recentArticles.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        if (recentArticles) {
            recentArticles.innerHTML = `
                <tr>
                    <td colspan="4">دریافت اطلاعات با خطا مواجه شد.</td>
                </tr>
            `;
        }
    }
}


async function deleteArticle(id) {
    if (!confirm("آیا از حذف این مقاله مطمئن هستید؟")) return;

    try {
        const response = await fetch(`/api/articles/${id}/delete/`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.error || "حذف مقاله انجام نشد.");
            return;
        }

        alert("مقاله با موفقیت حذف شد.");
        displayArticles();

    } catch (error) {
        alert("ارتباط با سرور برقرار نشد.");
    }
}


async function editArticle(article) {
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

    try {
        const response = await fetch(`/api/articles/${article.id}/update/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle.trim(),
                authors: newAuthors.trim(),
                year: year
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.error || "ویرایش مقاله انجام نشد.");
            return;
        }

        alert("مقاله با موفقیت ویرایش شد.");
        displayArticles();

    } catch (error) {
        alert("ارتباط با سرور برقرار نشد.");
    }
}


displayArticles();
