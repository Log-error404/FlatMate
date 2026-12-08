
from fastapi import HTTPException
from services.auth_service import login_user


def login_controller(data):
    result = login_user(data.email, data.password)

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return result
