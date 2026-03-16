import { useEffect, useState } from "react";
import "./List.css";
import type { User } from "../../types/user";

type ListProps = {
  selectedId: number | null;
  onSelect: (user: User) => void;
};

export default function List({ selectedId, onSelect }: ListProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json"
        );

        if (!response.ok) {
          throw new Error("Ошибка загрузки списка пользователей");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.warn(err);
        setError("Не удалось загрузить список пользователей");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return <div className="list-loading">Loading...</div>;
  }

  if (error) {
    return <div className="list-error">{error}</div>;
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li
          key={user.id}
          className={`user-item ${selectedId === user.id ? "active" : ""}`}
          onClick={() => onSelect(user)}
        >
          {user.name}
        </li>
      ))}
    </ul>
  );
}