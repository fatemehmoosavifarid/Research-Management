import json
from pathlib import Path

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .storage import load_shares, add_share

BASE_DIR = Path(__file__).resolve().parent.parent
USERS_FILE = BASE_DIR / "data" / "users.json"
ARTICLES_FILE = BASE_DIR / "data" / "articles.json"


def load_json(file_path):
    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


@csrf_exempt
def create_share(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body)
        article_id = data.get("articleId")
        recipient_id = data.get("recipientId")
        owner_id = data.get("ownerId")
        permission = data.get("permission", "summary")

        if not article_id or not recipient_id or not owner_id:
            return JsonResponse({"error": "اطلاعات ناقص است."}, status=400)

        users = load_json(USERS_FILE)
        articles = load_json(ARTICLES_FILE)

        owner = next((user for user in users if user["id"] == owner_id), None)
        recipient = next((user for user in users if user["id"] == recipient_id), None)
        article = next((item for item in articles if item["id"] == article_id), None)

        if not owner or not recipient or not article:
            return JsonResponse({"error": "کاربر یا مقاله پیدا نشد."}, status=404)

        if article["ownerId"] != owner_id:
            return JsonResponse({"error": "شما مالک این مقاله نیستید."}, status=403)

        if owner_id == recipient_id:
            return JsonResponse({"error": "نمی‌توانید مقاله را با خودتان به اشتراک بگذارید."}, status=400)

        if permission not in ["summary", "summary_notes"]:
            return JsonResponse({"error": "نوع دسترسی نامعتبر است."}, status=400)

        shares = load_shares()

        duplicate = any(
            share["articleId"] == article_id and
            share["recipientId"] == recipient_id
            for share in shares
        )

        if duplicate:
            return JsonResponse({"error": "این مقاله قبلاً به این کاربر ارسال شده است."}, status=409)

        new_share = {
            "id": max([share["id"] for share in shares], default=0) + 1,
            "articleId": article_id,
            "ownerId": owner_id,
            "recipientId": recipient_id,
            "permission": permission
        }

        add_share(new_share)

        return JsonResponse({
            "message": "مقاله با موفقیت به اشتراک گذاشته شد.",
            "share": new_share
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({"error": "فرمت JSON نامعتبر است."}, status=400)

def list_shares(request):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    shares = load_shares()
    return JsonResponse({"shares": shares})    