
const params = new URLSearchParams(window.location.search);
const articleId = Number(params.get("id"));

let articles = JSON.parse(localStorage.getItem("articles")) || [];

const article = articles.find(item => item.id === articleId);

const resultMessage = document.getElementById("resultMessage");

if (article) {
    document.getElementById("detailTitle").textContent = article.title;
    document.getElementById("detailAuthors").textContent = article.authors;
    document.getElementById("detailYear").textContent = article.year;
    document.getElementById("detailCategory").textContent = article.category;
    document.getElementById("detailDoi").textContent = article.doi || "-";

    const detailLink = document.getElementById("detailLink");

    if (article.link) {
        detailLink.href = article.link;
    } else {
        detailLink.hidden = true;
    }

    const readingStatus = document.getElementById("readingStatus");
    readingStatus.value = article.status || "در صف مطالعه";

    readingStatus.addEventListener("change", function() {
        article.status = readingStatus.value;

        localStorage.setItem("articles", JSON.stringify(articles));

        resultMessage.textContent = "وضعیت مطالعه با موفقیت تغییر کرد.";
    });

    document.getElementById("summary").value = article.summary || "";
    document.getElementById("notes").value = article.notes || "";

} else {
    resultMessage.textContent = "مقاله پیدا نشد. لطفاً از صفحه جست‌وجو مقاله‌ای انتخاب کنید.";
}


function saveSummary() {
    article.summary = document.getElementById("summary").value;

    localStorage.setItem("articles", JSON.stringify(articles));

    resultMessage.textContent = "خلاصه مقاله با موفقیت ذخیره شد.";
}


function saveNotes() {
    article.notes = document.getElementById("notes").value;

    localStorage.setItem("articles", JSON.stringify(articles));

    resultMessage.textContent = "یادداشت شما با موفقیت ذخیره شد.";
}

