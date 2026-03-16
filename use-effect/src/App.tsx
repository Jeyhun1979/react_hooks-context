import { useState } from "react";
import "./App.css";
import type { User } from "./types/user";

import List from "./components/List/List";
import Details from "./components/Details/Details";


function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleSelect = (user: User) => {
    setSelectedUser((prev) => {
      if (prev?.id === user.id) {
        return prev; 
      }
      return user;
    });
  };

  return (
    <div className="app-container">
      <List
        selectedId={selectedUser?.id ?? null}
        onSelect={handleSelect}
      />

      <Details info={selectedUser} />
    </div>
  );
}

export default App;