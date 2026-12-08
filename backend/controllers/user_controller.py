
from fastapi import HTTPException
from services import user_service


def register_user_controller(user):
    created_user = user_service.create_user(user.model_dump())

    if created_user is None:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    return created_user
