
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const articleList = document.getElementById("articleList");
const searchMessage = document.getElementById("searchMessage");

let articles = [];

function displayArticles(filteredArticles) {
    articleList.innerHTML = "";

    if (filteredArticles.length === 0) {
        searchMessage.textContent = "مقاله‌ای پیدا نشد.";
        return;
    }

    searchMessage.textContent = "";

    filteredArticles.forEach(function(article) {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = article.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = article.category;

        const statusCell = document.createElement("td");
        statusCell.textContent = article.status;

        const actionCell = document.createElement("td");

        const detailButton = document.createElement("button");
        detailButton.textContent = "مشاهده جزئیات";

        detailButton.addEventListener("click", function() {
            window.location.href =
                "article-details.html?id=" + article.id;
        });

        actionCell.appendChild(detailButton);
        row.append(titleCell, categoryCell, statusCell, actionCell);
        articleList.appendChild(row);
    });
}

function searchArticles() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    const filteredArticles = articles.filter(function(article) {
        const matchesTitle =
            (article.title || "").toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            article.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "" ||
            article.status === selectedStatus;

        return matchesTitle && matchesCategory && matchesStatus;
    });

    displayArticles(filteredArticles);
}

async function loadArticles() {
    try {
        searchMessage.textContent = "در حال دریافت مقالات...";

        const response = await fetch("/api/articles/list/");

        if (!response.ok) {
            throw new Error("دریافت مقالات ناموفق بود.");
        }

        const data = await response.json();
        articles = data.articles;

        searchArticles();

    } catch (error) {
        searchMessage.textContent = error.message;
    }
}

searchInput.addEventListener("input", searchArticles);
categoryFilter.addEventListener("change", searchArticles);
statusFilter.addEventListener("change", searchArticles);

loadArticles();
 