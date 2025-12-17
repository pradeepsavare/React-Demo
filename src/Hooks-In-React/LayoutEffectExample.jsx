import { useState, useEffect, useLayoutEffect } from 'react';
    
    function LayoutEffectExample() {
      const [count, setCount] = useState(0);
    
      useEffect(() => {
        console.log("useEffect:", count);
      }, [count]);
    
      useLayoutEffect(() => {
        console.log("useLayoutEffect:", count);
      }, [count]);
    
      return (
        <div>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <p>Count: {count}</p>
          <div
            style={{
              width: `${count * 50}px`,
              height: `${count * 50}px`,
              background: "red"
            }}
          ></div>
        </div>
      );
    }
    
    export default LayoutEffectExample;