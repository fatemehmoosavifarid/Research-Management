

const articleForm = document.getElementById("articleForm");

articleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const authors = document.getElementById("authors").value.trim();
    const year = Number(document.getElementById("year").value);
    const doi = document.getElementById("doi").value.trim();
    const category = document.getElementById("category").value;
    const link = document.getElementById("link").value.trim();
    const fileInput = document.getElementById("file");
    const message = document.getElementById("articleMessage");

    if (doi !== "" && !/^10\.\d{4,9}\/\S+$/.test(doi)) {
        message.textContent = "قالب DOI معتبر نیست.";
        message.style.color = "red";
        return;
    }

    let fileName = "";

    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const allowedTypes = [".pdf", ".doc", ".docx"];
        const extension = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();

        if (!allowedTypes.includes(extension)) {
            message.textContent = "فقط فایل PDF یا Word مجاز است.";
            message.style.color = "red";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            message.textContent = "حجم فایل نباید بیشتر از ۲ مگابایت باشد.";
            message.style.color = "red";
            return;
        }

        fileName = file.name;
    }

    const article = {
        id: Date.now(),
        title: title,
        authors: authors,
        year: year,
        doi: doi,
        category: category,
        link: link,
        fileName: fileName,
        status: "در صف مطالعه"
    };

    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    if (doi !== "" && articles.some(item => item.doi === doi)) {
        message.textContent = "این DOI قبلاً ثبت شده است.";
        message.style.color = "red";
        return;
    }

    articles.push(article);

    localStorage.setItem("articles", JSON.stringify(articles));

    message.textContent = "مقاله با موفقیت ذخیره شد.";
    message.style.color = "green";

    articleForm.reset();
});
