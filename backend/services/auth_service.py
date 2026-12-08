from core.security import verify_password
from core.token import create_access_token
from services.user_service import users


def login_user(email: str, password: str):

    for user in users:

        if user["email"] == email:

            if not verify_password(
                password,
                user["hashed_password"]
            ):
                return None

            return {
                "access_token": create_access_token(user["id"]),
                "token_type": "bearer"
            }

    return None