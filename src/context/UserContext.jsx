import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: "", registeredEvents: [] });

  const registerEvent = (eventId) => {
    if (!user.registeredEvents.includes(eventId)) {
      setUser({ ...user, registeredEvents: [...user.registeredEvents, eventId] });
    }
  };

  return (
    <UserContext.Provider value={{ user, registerEvent }}>
      {children}
    </UserContext.Provider>
  );
};
