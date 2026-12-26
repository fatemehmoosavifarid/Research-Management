import json
from pathlib import Path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

BASE_DIR = Path(__file__).resolve().parent.parent
USERS_FILE = BASE_DIR / "data" / "users.json"


def list_users(request):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    with open(USERS_FILE, "r", encoding="utf-8") as file:
        users = json.load(file)

    return JsonResponse({"users": users})


@csrf_exempt
def toggle_user(request, user_id):
    if request.method != "PUT":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    with open(USERS_FILE, "r", encoding="utf-8") as file:
        users = json.load(file)

    user = next(
        (item for item in users if item["id"] == user_id),
        None
    )

    if not user:
        return JsonResponse({"error": "کاربر پیدا نشد."}, status=404)

    user["status"] = "مسدود" if user.get("status", "فعال") == "فعال" else "فعال"

    with open(USERS_FILE, "w", encoding="utf-8") as file:
        json.dump(users, file, ensure_ascii=False, indent=4)

    return JsonResponse({
        "message": "وضعیت کاربر تغییر کرد.",
        "user": user
    })