from decimal import Decimal
from pydantic import BaseModel , Field

class ExpenseBase(BaseModel):
    title : str = Field(min_length = 3)
    amount : Decimal = Field(gt = 0)
    category :str

class ExpenseCreate(ExpenseBase):
    paid_by : int

class ExpenseResponse(ExpenseBase):
    id: int
    paid_by: int