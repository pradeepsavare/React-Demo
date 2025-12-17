import React, { useState,useEffect } from 'react'

function UseState() {
    const [num, setNum] = useState(0);
    const [text, setText] = useState("");
    const [liked, setLiked] = useState(false);
    const [age, setAge] = useState(18);
    const [name, setName] = useState("Raju");
    const [ageinc,setAgeinc] = useState(20);

     useEffect(()=>{
            document.title = `Count: ${num}`
        },[num]);

    function increase() {
        setNum(num + 1);
    }
    function decrease() {
        setNum(num - 1);
    }
    function Restart() {
        setText("");
        setAge(18);
        setNum(0);
        setAgeinc(18);
    }

    function textChange(e) {
        setText(e.target.value)
    }
    function handleChange(e) {
        setLiked(e.target.checked)
    }

    function incrementcorrect() {
    setAgeinc(a => a + 1);
  }

  function incrementwrong(){
    setAgeinc(ageinc + 1);
  }

    return (
        <>
            {/* This is number use state */}
            <h1>The Counter Value: {num}</h1>
            <button onClick={increase}>+</button>
            <button onClick={decrease}>-</button>
            <hr />

            {/* this is text usestate */}
            <h1>This is your Message... <br /> {text}</h1>
            <input type="text" value={text} onChange={textChange} />
            <br />
            <button onClick={Restart}>Restart</button>
            <hr />

            {/* this is checkbox use state */}
            <label >
                <input type="checkbox" checked={liked} onChange={handleChange} />
                you liked This
            </label>
            <p>You {liked ? 'liked' : 'Not liked'}, This .</p>
            <hr />

            {/* Change two variables value */}
            <input value={name} onChange={(e) => { setName(e.target.value) }} />
            <button onClick={() => { setAge(age + 1) }}>Increase Your Age</button>
            <p>Hello, {name}. Your Age Is : {age} !</p>
            <hr />

            {/* Increment 3 time in one click using state(prev->prev + 1)like that  */}
            <p>Increment 3 time in one click using setage(prev-prev + 1)like that</p>
            <h1>Your age: {ageinc}</h1>
            <button onClick={() => {
                incrementcorrect();
                incrementcorrect();
                incrementcorrect();
            }}>+3</button>
            <button onClick={() => {
                incrementcorrect();
            }}>+1</button>

            <hr />

               {/* Not Increment 3 time in one click using setage(age +1)like that  */}
               <p>Not Increment 3 time in one click using setage(age +1)like that</p>
            <h1>Your age: {ageinc}</h1>
            <button onClick={() => {
                incrementwrong();
                incrementwrong();
                incrementwrong();
            }}>+3</button>
            <button onClick={() => {
                incrementwrong();
            }}>+1</button>

        </>

    )
}

export default UseState