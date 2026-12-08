
from fastapi import APIRouter, status

from schemas.user_schema import UserCreate, UserResponse
from controllers import user_controller
from fastapi import Depends
from core.auth import get_current_user

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register_user(user: UserCreate):
    return user_controller.register_user_controller(user)
@router.get("/me", response_model=UserResponse)
def get_my_profile(current_user: dict = Depends(get_current_user)):
    return current_user
