# Team tasks

| Member | Area | Folders |
|---|---|---|
| 1 | Frontend (done as a working demo UI) | `frontend/` — wire the API at `TODO(backend)` markers in `js/app.js` |
| 2 | Node.js + Express backend | `backend/routes`, `backend/controllers`, `backend/utils` |
| 3 | SQLite database | `backend/database` |
| 4 | Split / settlement logic + UPI | `backend/utils` (calc), payment routes |

Suggested tables (Member 3): `users`, `flats`, `flat_members(flat_id,user_id,is_admin)`, `expenses(flat_id,paid_by,name,category,amount,date)`, `expense_shares(expense_id,user_id,amount)`, `payments(from,to,amount,status)`, `notifications`.
Member 4: compute net balances from `expense_shares`, then a settlement list. Validate UPI links. Never mark a payment successful just because a UPI app opened.
Passwords must be hashed (bcrypt). Never commit `.env` or database files.
