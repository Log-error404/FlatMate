
from fastapi import APIRouter, status

from schemas.expense_schema import ExpenseCreate, ExpenseResponse
from controllers import expense_controller

router = APIRouter(
    prefix="/expenses",
    tags=["Expenses"]
)


@router.post(
    "",
    response_model=ExpenseResponse,
    status_code=status.HTTP_201_CREATED
)
def create_expense(expense: ExpenseCreate):
    return expense_controller.create_expense_controller(expense)


@router.get("", response_model=list[ExpenseResponse])
def get_expenses():
    return expense_controller.get_expenses_controller()


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_expense(expense_id: int):
    return expense_controller.get_expense_controller(expense_id)


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense(expense_id: int, data: ExpenseCreate):
    return expense_controller.update_expense_controller(expense_id, data)


@router.delete("/{expense_id}")
def delete_expense(expense_id: int):
    return expense_controller.delete_expense_controller(expense_id)
