import { useEffect, useState } from "react";
import "./Details.css";
import type { User, UserDetails } from "../../types/user";


type DetailsProps = {
  info: User | null;
};

export default function Details({ info }: DetailsProps) {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userId = info?.id;
  useEffect(() => {
    if (!userId) return;

    const loadDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${userId}.json`
        );

        if (!response.ok) {
          throw new Error("Ошибка загрузки пользователя");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        console.warn(err);
        setError("Не удалось загрузить данные пользователя");
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [userId]);

  if (!userId) {
    return <div className="details-empty"></div>;
  }

  if (loading) {
    return <div className="details-loading">Loading...</div>;
  }

  if (error) {
    return <div className="details-error">{error}</div>;
  }

  if (!user) return null;

  return (
    <div className="details-card">
      <img src={user.avatar} alt={user.name} className="details-avatar" />

      <h2 className="details-name">{user.name}</h2>

      <div className="details-info">
        <div className="details-row">
          <span className="label">City:</span> {user.details.city}
        </div>

        <div className="details-row">
          <span className="label">Company:</span> {user.details.company}
        </div>

        <div className="details-row">
          <span className="label">Position:</span> {user.details.position}
        </div>
      </div>
    </div>
  );
}