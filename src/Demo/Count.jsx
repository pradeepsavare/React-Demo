import React, { useState } from 'react'

function Count() {
    const [count,setCount] = useState(0);

    function increment(){
        setCount(count + 1);
    }

    function decrement(){
        if (count <= 0) {
 setCount(0);
}else{
    setCount(count - 1);
}
    }

  return (
    <>
    <div style={{backgroundColor: "yellow",margin: 10,padding:5,textAlign:"center"}}>
    <h1>Count : {count}</h1>
    <button onClick={increment}>Click for +</button>
    <button onClick={decrement}>Click for -</button>
    </div>
    </>
  )
}

export default Count