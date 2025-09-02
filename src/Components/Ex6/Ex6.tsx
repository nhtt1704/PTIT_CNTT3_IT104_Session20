import React, { useState, useEffect, useRef } from 'react';

interface ModalProps {}

export default function Ex6({}: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div>
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button onClick={openModal}>Mở Modal</button>

      {isOpen && (
        <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: '#ccc', padding: '20px', border: '2px solid #000' }}>
          <h3>Đăng nhập</h3>
          <input
            ref={inputRef}
            type="text"
            placeholder="Nhập thông tin đăng nhập"
          />
          <button onClick={closeModal} style={{ backgroundColor: 'red', color: 'white', marginLeft: '10px' }}>Đóng</button>
        </div>
      )}
    </div>
  );
}