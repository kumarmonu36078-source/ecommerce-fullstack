import { createContext, useContext, useState, useEffect } from "react";
import { useFatch } from "../hook/useFatch";
import { apiUrl } from "../api.js";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const { data, error, loading } = useFatch(apiUrl("/users/me"));

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (data) setUser(data);
  }, [data]);

  const logout = async () => {
    try {
      await fetch(apiUrl("/users/logout"), {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
    } catch (error) {
      console.log("logout is failed ", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user: data, error, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);