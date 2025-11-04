import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("sg_user")) || null;
  });

  const [configKey, setConfigKey] = useState(() => {
    return localStorage.getItem("sg_config_key") || "";
  });

  useEffect(() => {
    if (user) localStorage.setItem("sg_user", JSON.stringify(user));
    else localStorage.removeItem("sg_user");
  }, [user]);

  useEffect(() => {
    if (configKey) localStorage.setItem("sg_config_key", configKey);
    else localStorage.removeItem("sg_config_key");
  }, [configKey]);

  return (
    <AuthContext.Provider
      value={{
        user,
        login: (email) => setUser({ email }),
        logout: () => {
          setUser(null);
          setConfigKey("");
        },
        configKey,
        setConfigKey,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}