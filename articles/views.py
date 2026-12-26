import json
from pathlib import Path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

BASE_DIR = Path(__file__).resolve().parent.parent
ARTICLES_FILE = BASE_DIR / "data" / "articles.json"


def article_detail(request, article_id):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    with open(ARTICLES_FILE, "r", encoding="utf-8") as file:
        articles = json.load(file)

    article = next(
        (item for item in articles if item["id"] == article_id),
        None
    )

    if not article:
        return JsonResponse({"error": "مقاله پیدا نشد."}, status=404)
        

    return JsonResponse({"article": article})

def list_articles(request):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    with open(ARTICLES_FILE, "r", encoding="utf-8") as file:
        articles = json.load(file)

    return JsonResponse({"articles": articles})



@csrf_exempt
def update_article(request, article_id):
    if request.method != "PUT":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body)

        with open(ARTICLES_FILE, "r", encoding="utf-8") as file:
            articles = json.load(file)

        article = next(
            (item for item in articles if item["id"] == article_id),
            None
        )

        if not article:
            return JsonResponse({"error": "مقاله پیدا نشد."}, status=404)

        if "title" in data:
            title = data["title"].strip()
            if not title:
                return JsonResponse({"error": "عنوان مقاله نمی‌تواند خالی باشد."}, status=400)
            article["title"] = title

        if "authors" in data:
            authors = data["authors"].strip()
            if not authors:
                return JsonResponse({"error": "نام نویسندگان نمی‌تواند خالی باشد."}, status=400)
            article["authors"] = authors

        if "year" in data:
            try:
                year = int(data["year"])
            except (ValueError, TypeError):
                return JsonResponse({"error": "سال انتشار نامعتبر است."}, status=400)

            if year < 1900 or year > 2026:
                return JsonResponse({"error": "سال انتشار نامعتبر است."}, status=400)

            article["year"] = year

        if "summary" in data:
            article["summary"] = data["summary"]

        if "notes" in data:
            article["notes"] = data["notes"]

        if "status" in data:
            allowed_statuses = [
                "در صف مطالعه",
                "در حال مطالعه",
                "تمام‌شده"
            ]

            if data["status"] not in allowed_statuses:
                return JsonResponse({"error": "وضعیت نامعتبر است."}, status=400)

            article["status"] = data["status"]

        with open(ARTICLES_FILE, "w", encoding="utf-8") as file:
            json.dump(articles, file, ensure_ascii=False, indent=4)

        return JsonResponse({
            "message": "اطلاعات مقاله با موفقیت به‌روزرسانی شد.",
            "article": article
        })

    except json.JSONDecodeError:
        return JsonResponse({"error": "فرمت JSON نامعتبر است."}, status=400)


@csrf_exempt
def create_article(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body)

        title = data.get("title", "").strip()
        authors = data.get("authors", "").strip()
        doi = data.get("doi", "").strip()
        category = data.get("category", "").strip()
        year = data.get("year")
        link = data.get("link", "").strip()
        file_name = data.get("fileName", "")

        if not title or not authors or not category or not year:
            return JsonResponse({"error": "اطلاعات مقاله ناقص است."}, status=400)

        try:
            year = int(year)
        except (ValueError, TypeError):
            return JsonResponse({"error": "سال انتشار نامعتبر است."}, status=400)

        if year < 1900 or year > 2026:
            return JsonResponse({"error": "سال انتشار نامعتبر است."}, status=400)

        with open(ARTICLES_FILE, "r", encoding="utf-8") as file:
            articles = json.load(file)

        if doi and any(item.get("doi") == doi for item in articles):
            return JsonResponse({"error": "این DOI قبلاً ثبت شده است."}, status=409)

        new_article = {
            "id": max([item["id"] for item in articles], default=100) + 1,
            "ownerId": 1,
            "title": title,
            "authors": authors,
            "year": year,
            "doi": doi,
            "category": category,
            "link": link,
            "fileName": file_name,
            "status": "در صف مطالعه",
            "summary": "",
            "notes": ""
        }

        articles.append(new_article)

        with open(ARTICLES_FILE, "w", encoding="utf-8") as file:
            json.dump(articles, file, ensure_ascii=False, indent=4)

        return JsonResponse({
            "message": "مقاله با موفقیت ثبت شد.",
            "article": new_article
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({"error": "فرمت JSON نامعتبر است."}, status=400)


@csrf_exempt
def delete_article(request, article_id):
    if request.method != "DELETE":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    with open(ARTICLES_FILE, "r", encoding="utf-8") as file:
        articles = json.load(file)

    updated_articles = [
        article for article in articles
        if article["id"] != article_id
    ]

    if len(articles) == len(updated_articles):
        return JsonResponse({"error": "مقاله پیدا نشد."}, status=404)

    with open(ARTICLES_FILE, "w", encoding="utf-8") as file:
        json.dump(updated_articles, file, ensure_ascii=False, indent=4)

    return JsonResponse({"message": "مقاله با موفقیت حذف شد."})