
import json
from pathlib import Path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .storage import load_comments, add_comment

BASE_DIR = Path(__file__).resolve().parent.parent
ARTICLES_FILE = BASE_DIR / "data" / "articles.json"
USERS_FILE = BASE_DIR / "data" / "users.json"


def load_json(file_path):
    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


@csrf_exempt
def create_comment(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body)

        article_id = data.get("articleId")
        author_id = data.get("authorId")
        content = data.get("content", "").strip()

        if not article_id or not author_id or not content:
            return JsonResponse({"error": "اطلاعات نظر ناقص است."}, status=400)

        if len(content) < 3:
            return JsonResponse({"error": "نظر باید حداقل ۳ کاراکتر باشد."}, status=400)

        articles = load_json(ARTICLES_FILE)
        users = load_json(USERS_FILE)

        article = next((item for item in articles if item["id"] == article_id), None)
        author = next((user for user in users if user["id"] == author_id), None)

        if not article:
            return JsonResponse({"error": "مقاله پیدا نشد."}, status=404)

        if not author:
            return JsonResponse({"error": "کاربر پیدا نشد."}, status=404)

        comments = load_comments()

        comment = {
            "id": max([item["id"] for item in comments], default=0) + 1,
            "articleId": article_id,
            "authorId": author_id,
            "content": content,
            "authorName": author["fullName"],
            "createdAt": __import__("datetime").datetime.now().isoformat()
        }

        add_comment(comment)

        return JsonResponse({
            "message": "نظر با موفقیت ثبت شد.",
            "comment": comment
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({"error": "فرمت JSON نامعتبر است."}, status=400)


def list_comments(request):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    article_id = request.GET.get("articleId")
    comments = load_comments()

    if article_id:
        comments = [
            comment for comment in comments
            if str(comment["articleId"]) == article_id
        ]

    return JsonResponse({"comments": comments})
