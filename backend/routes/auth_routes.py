
from fastapi import APIRouter

from schemas.auth_schema import LoginRequest, TokenResponse
from controllers.auth_controller import login_controller

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest):
    return login_controller(data)
