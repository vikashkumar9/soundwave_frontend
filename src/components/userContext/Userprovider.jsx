import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const getUser = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/user", {
        withCredentials: true,
      });

      setUser(response.data.user);
    } catch (error) {
      console.error("User not authenticated");
      setUser(null);
    }
  };
  useEffect(() => {
    getUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, getUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
