
const FM_CONFIG = {
  API_BASE: "http://127.0.0.1:8000",
};

async function fmApi(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("fm_token");

  const response = await fetch(FM_CONFIG.API_BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.detail || result.message || `Error ${response.status}`);
  }

  return result;
}

const FM_API = {
  login: (data) =>
    fmApi("/auth/login", { method: "POST", body: data }),

  register: (data) =>
    fmApi("/users/register", { method: "POST", body: data }),

  me: () => fmApi("/users/me"),

  expenses: () => fmApi("/expenses"),

  expense: (id) => fmApi(`/expenses/${id}`),

  addExpense: (data) =>
    fmApi("/expenses", { method: "POST", body: data }),

  updateExpense: (id, data) =>
    fmApi(`/expenses/${id}`, { method: "PUT", body: data }),

  deleteExpense: (id) =>
    fmApi(`/expenses/${id}`, { method: "DELETE" }),
};
