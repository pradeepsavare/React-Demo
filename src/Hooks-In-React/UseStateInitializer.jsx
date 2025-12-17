import React, { useState } from 'react'

function createInitialTodos() {
    const initialTodos = [];
    for (let i = 0; i < 10; i++) {
        initialTodos.push({
            id: i,
            text: 'Item ' + (i + 1)
        });
    }
    return initialTodos;
}
function UseStateInitializer() {

// This example passes the initializer function, so the createInitialTodos function only runs during initialization. It does not run when component re-renders, such as when you type into the input.

    const [todos, setTodos] = useState(createInitialTodos);
    const [text, setText] = useState('');
    return (
        <>
            <input
                value={text}
                onChange={e => setText(e.target.value)}
            />
            <button onClick={() => {
                setText('');
                setTodos([{
                    id: todos.length,
                    text: text
                }, ...todos]);
            }}>Add</button>
            <ul>
                {todos.map(item => (
                    <li key={item.id}>
                        {item.text}
                    </li>
                ))}
            </ul>
        </>
    )
}

export default UseStateInitializer;