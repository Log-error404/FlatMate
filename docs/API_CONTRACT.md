# API Contract (PROPOSAL — backend team must confirm or change)

Base URL: `http://localhost:5000/api`. JSON in/out. Auth: `Authorization: Bearer <token>`.
Money: send rupees as numbers (e.g. `900`). Backend may store integer paise internally. Dates: `YYYY-MM-DD`.

| Method | Path | Body / Query | Returns |
|---|---|---|---|
| POST | /auth/register | `{name,email,password}` | `{token,user}` |
| POST | /auth/login | `{email,password}` | `{token,user}` |
| GET | /flats | – | `[{id,name,address,memberCount}]` |
| POST | /flats | `{name,address?}` | `{id,name,address}` |
| GET | /flats/:id/members | – | `[{id,name,email,isAdmin}]` |
| POST | /flats/:id/members | `{email}` | `{id,name,isAdmin}` |
| GET | /flats/:id/expenses | `?from&to&category` | `[Expense]` |
| POST | /flats/:id/expenses | `Expense` without `id` | `Expense` |
| GET | /flats/:id/balances | – | `{net:[{userId,amount}]}` (+ = is owed) |
| GET | /flats/:id/settlements/suggested | – | `[{fromUserId,toUserId,amount}]` |
| GET | /notifications | – | `[{id,type,text,read,createdAt}]` |
| PATCH | /notifications/:id/read | – | `{ok:true}` |
| POST | /payments | `{toUserId,amount,flatId}` | `{id,status:"pending",upiLink}` |
| PATCH | /payments/:id/confirm | `{confirmedBy:"user"}` | `{id,status}` |

`Expense = { id, name, category, amount, paidBy: userId, date, shares: [{userId, amount}] }`
Categories used by the UI: Groceries, Electricity, Wi-Fi, Rent, Water, Travel, Food, Other.

Payment status values: `pending`, `user_confirmed`, `provider_verified` (later), `failed`.
**Rule:** opening a UPI app never means success. Only set `user_confirmed` when the user says so.

## Mapping to the current frontend
`S.ex` rows are arrays: `[name, category, amount, paidBy, "04 Dec", "2026-12-04", sharesArray]`.
`sharesArray` has one amount per flatmate in the order You, Rahul, Aman, Vishal (demo). Convert API data to this shape (or refactor to objects).
The frontend `calc()` is only a preview. Balances and settlements must come from the backend.
