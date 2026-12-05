const SESSION_KEY = "employee_session";

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("token");
};

export const getSession = () => {
  try {
    const storedSession = localStorage.getItem(SESSION_KEY);

    if (!storedSession) return null;

    const session = JSON.parse(storedSession);

    if (
      typeof session?.token !== "string" ||
      !session.token.trim() ||
      typeof session?.user?.id !== "string" ||
      !session.user.id.trim() ||
      typeof session?.user?.email !== "string"
    ) {
      clearSession();
      return null;
    }

    return session;
  } catch {
    clearSession();
    return null;
  }
};

export const saveSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  localStorage.removeItem("token");
};

export const getToken = () => {
  return getSession()?.token ?? null;
};
