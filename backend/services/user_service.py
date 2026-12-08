
from core.security import hash_password

users = []
next_id = 1


def create_user(data):
    global next_id

    for user in users:
        if user["email"] == data["email"]:
            return None

    user = {
        "id": next_id,
        "name": data["name"],
        "email": data["email"],
        "hashed_password": hash_password(data["password"])
    }

    users.append(user)
    next_id += 1

    return user
