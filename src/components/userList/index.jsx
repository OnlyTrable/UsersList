import React from 'react';
import { useSelector } from 'react-redux';

function UserList() {
  const users = useSelector((state) => state.users.users);

  return (
    <div>
      <h2>Список користувачів</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;