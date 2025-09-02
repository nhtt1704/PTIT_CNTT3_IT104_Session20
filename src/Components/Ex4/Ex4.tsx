import React, { useState, useEffect } from 'react';

interface PageTitleProps {}

export default function Ex4({}: PageTitleProps) {
  const [title, setTitle] = useState('');

  useEffect(() => {
    document.title = `Tiêu đề trang: ${title}`;
  }, [title]);

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập tiêu đề trang"
      />
    </div>
  );
}