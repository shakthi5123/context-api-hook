// context/UserContext.js
import { createContext } from "react";

export const UserContext = createContext();

// context/UserProvider.js
import { useState } from "react";
import { UserContext } from "./UserContext";

const UserProvider = ({ children }) => {
  const [user, setUser] = useState("Sakthi");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;

// main.jsx or App.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import UserProvider from "./context/UserProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <UserProvider>
    <App />
  </UserProvider>
);

// components/Profile.jsx
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h1>User: {user}</h1>
      <button onClick={() => setUser("New User")}>
        Change User
      </button>
    </div>
  );
};

export default Profile;