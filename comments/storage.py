
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
COMMENTS_FILE = BASE_DIR / "data" / "comments.json"


def load_comments():
    with open(COMMENTS_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def save_comments(comments):
    with open(COMMENTS_FILE, "w", encoding="utf-8") as file:
        json.dump(comments, file, ensure_ascii=False, indent=4)


def add_comment(comment):
    comments = load_comments()
    comments.append(comment)
    save_comments(comments)
    return comment
