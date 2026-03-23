import { useEffect, useState } from "react";
import api from "./api";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/api/users")
      .then(res => {
        console.log(res.data);
        setUsers(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.map((u, i) => (
        <div key={i}>{u.name}</div>
      ))}
    </div>
  );
}
