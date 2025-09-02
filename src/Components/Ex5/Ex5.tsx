import React, { useState, useEffect } from 'react';

interface TimerProps {}

export default function Ex5({}: TimerProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h2>Bộ đếm: {count} giây</h2>
    </div>
  );
}