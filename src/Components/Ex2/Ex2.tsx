import React, { useState } from 'react';

interface UserProfileProps {}

export default function Ex2({}: UserProfileProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [displayInfo, setDisplayInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayInfo(true);
  };

  return (
    <div>
      <h2>Thông tin người dùng</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Nhập email"
        />
        <button type="submit">Gửi</button>
      </form>
      {displayInfo && (
        <div style={{ backgroundColor: '#e6ffe6', padding: '10px', marginTop: '10px' }}>
          <p>Tên: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}