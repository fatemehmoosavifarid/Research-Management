import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
SHARES_FILE = BASE_DIR / "data" / "shares.json"


def load_shares():
    with open(SHARES_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def save_shares(shares):
    with open(SHARES_FILE, "w", encoding="utf-8") as file:
        json.dump(shares, file, ensure_ascii=False, indent=4)


def add_share(share):
    shares = load_shares()
    shares.append(share)
    save_shares(shares)
    return share


def delete_share(share_id):
    shares = load_shares()
    updated_shares = [share for share in shares if share["id"] != share_id]
    save_shares(updated_shares)
    return len(shares) != len(updated_shares)