from fastapi import FastAPI , status

from schemas.user_schema import UserCreate, UserResponse

from schemas.expense_schema import ExpenseCreate, ExpenseResponse

app = FastAPI( title="FlatMate API",
    description="Shared Flat Expense Manager",
    version="1.0.0")

@app.get("/")

def home():
    return {
        "message" :"Welcome to FlatMate Api",
        "status" : "running"
    }


@app.get("/health")

def health():
    return{
        "status":"healthy"
                }

# User is Created and Give Response

@app.post("/user" , response_model = UserResponse , status_code = status.HTTP_201_CREATED )
def User(user : UserCreate):
    return{
        "message": "User created Successfully",
        "id": int,  # This would typically be replaced with the actual user ID from the database
        "name": user.name,
        "email": user.email,
       
    }

# Expense is Created and Give response

@app.post("/expense", response_model = ExpenseResponse , status_code =status.HTTP_201_CREATED)
def create_expense(expense : ExpenseCreate):
    return{
        "message": "Expense Created Successfully",
        "id" : 1,
        "title" :expense.title,
        "amount" : expense.amount,
        "category":expense.category,
        "paid_by": expense.paid_by,
    }