
expenses = []
next_id = 1


def create_expense(data):
    global next_id

    expense = {
        "id": next_id,
        **data
    }

    expenses.append(expense)
    next_id += 1

    return expense


def get_all_expenses():
    return expenses


def get_expense_by_id(expense_id):
    for expense in expenses:
        if expense["id"] == expense_id:
            return expense
    return None


def update_expense(expense_id, data):
    expense = get_expense_by_id(expense_id)

    if expense is None:
        return None

    expense.update(data)
    return expense


def delete_expense(expense_id):
    expense = get_expense_by_id(expense_id)

    if expense is None:
        return False

    expenses.remove(expense)
    return True
