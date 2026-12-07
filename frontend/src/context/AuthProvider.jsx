
import { createContext, useContext } from "react";
import { useFatch } from "../hook/useFatch";
import { useState } from "react";
import { useEffect } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const { data, error, loading } = useFatch("http://localhost:7000/users/me");

  const[user,setUser] = useState(null)

  useEffect(()=>{
    if(data) setUser(data);
  },[data])

  
   const logout = async()=>{
    try {
        await fetch("http://localhost:7000/users/logout",{
            method:"POST",
            credentials:'include',

        });
        setUser(null)
        
    } catch (error) {
        console.log("logout is failed ",error)
        
    }
   };

  return (
    <AuthContext.Provider
      value={{user: data, error, loading,logout,}}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
