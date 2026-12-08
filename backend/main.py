from fastapi import FastAPI
from routes.expense_routes import router as expense_router
from routes.user_routes import router as user_router
from routes.auth_routes import router as auth_router
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI(
    title="FlatMate API",
    description="Shared Flat Expense Manager Backend",
    version="1.0.0"
)


@app.get("/")
def home():
    return {"message": "FlatMate API Running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


app.include_router(expense_router)
app.include_router(user_router)
app.include_router(auth_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Development only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)