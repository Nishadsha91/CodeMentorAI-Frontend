// import { createContext, useState, useEffect } from "react";
// import { loginUser, getProfile } from "../api/auth";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   const login = async (credentials) => {
//     const data = await loginUser(credentials);

//     // Save tokens correctly
//     localStorage.setItem("access_token", data.access);
//     localStorage.setItem("refresh_token", data.refresh);

//     const userData = await getProfile();
//     setUser(userData);

//     return userData;
//   };

//   const logout = () => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");
//     setUser(null);
//   };

//   const loadUser = async () => {
//     try {
//       const token = localStorage.getItem("access_token");
//       if (!token) return;

//       const userData = await getProfile();
//       setUser(userData);
//     } catch (error) {
//       console.log("Not logged in");
//     }
//   };

//   useEffect(() => {
//     loadUser();
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
import { createContext, useState, useEffect } from "react";
import { loginUser } from "../api/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOGIN FUNCTION
  const login = async (credentials) => {
    try {
      const data = await loginUser(credentials);

      // Save tokens
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);

      // backend ALREADY returns user object
      setUser(data.user);

      return data.user;
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
  };

  // LOAD USER ON PAGE REFRESH
  const loadUser = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setLoading(false);
      return;
    }

    // 🔥 For now (until profile-service is added):
    // Load user from token storage instead of API
    try {
      const storedUser = localStorage.getItem("cached_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.log("Error loading user");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadUser();
  }, []);

  // store user in localStorage whenever updated
  useEffect(() => {
    if (user) {
      localStorage.setItem("cached_user", JSON.stringify(user));
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
