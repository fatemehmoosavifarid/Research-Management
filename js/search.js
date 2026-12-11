

// دریافت عناصر صفحه جست‌وجو
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const articleList = document.getElementById("articleList");
const searchMessage = document.getElementById("searchMessage");


// نمایش مقاله‌ها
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

        row.appendChild(titleCell);
        row.appendChild(categoryCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        articleList.appendChild(row);
    });
}


// جست‌وجو و فیلتر مقاله‌ها
function searchArticles() {

    const articles =
        JSON.parse(localStorage.getItem("articles")) || [];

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


// نمایش همه مقاله‌ها هنگام ورود به صفحه
searchArticles();
