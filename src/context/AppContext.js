import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null);
  const [donations, setDonations] = useState([]);

  // ✅ Mock users for username/password login
  const mockUsers = [
    { username: "admin01", password: "admin123", role: "admin" },
    { username: "donor01", password: "donor123", role: "donor" },
    { username: "recipient01", password: "recipient123", role: "recipient" },
    { username: "logi01", password: "logi123", role: "logistics" },
  ];

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        donations,
        setDonations,
        mockUsers,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
