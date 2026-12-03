import { createContext, useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getSession, saveSession, clearSession } from "../utils/session";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const [session, setSession] = useState(() => getSession());

  const login = (data) => {
    if (!data?.token || !data?.user?.id) {
      throw new Error("Invalid authentication response");
    }

    queryClient.clear();

    const newSession = {
      token: data.token,
      user: data.user,
    };

    saveSession(newSession);
    setSession(newSession);
  };

  const logout = useCallback(() => {
    clearSession();
    queryClient.clear();
    setSession(null);
  }, [queryClient]);

  useEffect(() => {
    const handleExpiredSession = () => {
      logout();

      toast.error("Your session has expired. Please log in again.");
    };

    const handleStorageChange = (event) => {
      if (event.key === "employee_session" || event.key === null) {
        queryClient.clear();
        setSession(getSession());
      }
    };

    window.addEventListener("session-expired", handleExpiredSession);

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("session-expired", handleExpiredSession);

      window.removeEventListener("storage", handleStorageChange);
    };
  }, [logout, queryClient]);

  return (
    <AuthContext.Provider
      value={{
        token: session?.token ?? null,
        user: session?.user ?? null,
        isAuthenticated: Boolean(session?.token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
