const SESSION_KEY = "employee_session";

export const getSession = () => {
  try {
    const session = localStorage.getItem(SESSION_KEY);

    return session ? JSON.parse(session) : null;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
};

export const saveSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("token");
};

export const getToken = () => {
  return getSession()?.token ?? null;
};
