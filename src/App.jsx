import React, { useState, useEffect } from 'react';

function TimerComponent() {
  const [time, setTime] = useState(0);               
  const [inputValue, setInputValue] = useState('');  
  const [intervalMs, setIntervalMs] = useState(1000); 
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => prev + 1);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    const parsed = parseInt(value);
    if (!isNaN(parsed) && parsed > 0) {
      setIntervalMs(parsed);
    }
  };

  return (
    <div>
      <h2> Timer: {time} seconds</h2>
      <input
        type="text"
        placeholder="Enter interval in ms (e.g., 2000)"
        value={inputValue}
        onChange={handleChange}
      />
    </div>
  );
}

export default TimerComponent;
