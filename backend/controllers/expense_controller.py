
from fastapi import HTTPException
from services import expense_service


def create_expense_controller(data):
    return expense_service.create_expense(data.model_dump())


def get_expenses_controller():
    return expense_service.get_all_expenses()


def get_expense_controller(expense_id):
    expense = expense_service.get_expense_by_id(expense_id)

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    return expense


def update_expense_controller(expense_id, data):
    updated_expense = expense_service.update_expense(
        expense_id,
        data.model_dump()
    )

    if updated_expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    return updated_expense


def delete_expense_controller(expense_id):
    deleted = expense_service.delete_expense(expense_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Expense not found")

    return {"message": "Expense deleted successfully"}
