// src/Counter.js
import React, { useState } from 'react';
import './Counter.css'; // Importing the vibrant styles

const Counter = () => {
  // This is the Hook! 
  // 'count' is the variable, 'setCount' is the function to update it.
  // We start the count at 0.
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2> Counter</h2>
      
      {/* This displays the current number */}
      <div className="counter-display">
        {count}
      </div>
      
      <div className="button-group">
        {/* Decrement button subtracts 1 */}
        <button 
          className="btn decrement" 
          onClick={() => setCount(count - 1)}
        >
          - Decrement
        </button>
        
        {/* Reset button sets it back to 0 */}
        <button 
          className="btn reset" 
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        
        {/* Increment button adds 1 */}
        <button 
          className="btn increment" 
          onClick={() => setCount(count + 1)}
        >
          + Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;