
const params = new URLSearchParams(window.location.search);
const articleId = Number(params.get("id"));

const resultMessage = document.getElementById("resultMessage");
const commentForm = document.getElementById("commentForm");
const commentContent = document.getElementById("commentContent");
const commentMessage = document.getElementById("commentMessage");
const commentsList = document.getElementById("commentsList");

let article = null;

async function loadArticle() {
    try {
        const response = await fetch(`/api/articles/${articleId}/`);

        if (!response.ok) {
            throw new Error("مقاله پیدا نشد.");
        }

        const data = await response.json();
        article = data.article;

        document.getElementById("detailTitle").textContent = article.title;
        document.getElementById("detailAuthors").textContent = article.authors;
        document.getElementById("detailYear").textContent = article.year;
        document.getElementById("detailCategory").textContent = article.category;
        document.getElementById("detailDoi").textContent = article.doi || "-";

        const detailLink = document.getElementById("detailLink");

        if (article.link) {
            detailLink.href = article.link;
            detailLink.hidden = false;
        } else {
            detailLink.hidden = true;
        }

        document.getElementById("readingStatus").value =
            article.status || "در صف مطالعه";

        document.getElementById("summary").value = article.summary || "";
        document.getElementById("notes").value = article.notes || "";

    } catch (error) {
        resultMessage.textContent = error.message;
    }
}

async function updateArticle(updatedData) {
    try {
        const response = await fetch(
            `/api/articles/${articleId}/update/`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "ذخیره اطلاعات ناموفق بود.");
        }

        resultMessage.textContent = data.message;
        article = data.article;

    } catch (error) {
        resultMessage.textContent = error.message;
    }
}

function saveSummary() {
    updateArticle({
        summary: document.getElementById("summary").value
    });
}

function saveNotes() {
    updateArticle({
        notes: document.getElementById("notes").value
    });
}

document.getElementById("readingStatus").addEventListener("change", function() {
    updateArticle({
        status: this.value
    });
});

async function loadComments() {
    try {
        const response = await fetch(
            `/api/comments/list/?articleId=${articleId}`
        );

        if (!response.ok) {
            throw new Error("دریافت نظرات ناموفق بود.");
        }

        const data = await response.json();

        commentsList.innerHTML = "";

        if (data.comments.length === 0) {
            commentsList.textContent = "هنوز نظری ثبت نشده است.";
            return;
        }

        data.comments.forEach(function(comment) {
            const item = document.createElement("div");
            const author = document.createElement("strong");
            const content = document.createElement("p");

            author.textContent = comment.authorName || "کاربر";
            content.textContent = comment.content;

            item.append(author, content);
            commentsList.appendChild(item);
        });

    } catch (error) {
        commentMessage.textContent = error.message;
    }
}

commentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const content = commentContent.value.trim();

    if (!content) {
        commentMessage.textContent = "لطفاً نظر خود را بنویسید.";
        return;
    }

    try {
        const response = await fetch("/api/comments/create/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                articleId: articleId,
                authorId: 1,
                content: content
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "ثبت نظر ناموفق بود.");
        }

        commentMessage.textContent = data.message;
        commentContent.value = "";

        await loadComments();

    } catch (error) {
        commentMessage.textContent = error.message;
    }
});

loadArticle();
loadComments();
