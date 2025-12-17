import React, { useState } from 'react'

function UseStateInObj() {

    // Normal Object
    const [form, setForm] = useState({
        firstName: 'Barbara',
        lastName: 'Hepworth',
        email: 'bhepworth@sculpture.com',
    });

    // Nested Object
    const [person, setPerson] = useState({
        name: 'Einstein',
        artwork: {
            title: 'Walter Isaacson',
            city: 'Hamburg',
            image: 'data:image/jpeg;base64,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',
        }
    });

    function handleNameChange(e){
        setPerson({
            ...person,
            name: e.target.value
    })
    }
    function handleTitleChange(e){
        setPerson({
            ...person,
            artwork: {
                ...person.artwork,
                title: e.target.value
            }
        })

    }
    function handleCityChange(e){
        setPerson({
            ...person,
            artwork: {
                ...person.artwork,
                city: e.target.value
            }
        })
    }
    function handleImgChange(e){
        setPerson({
            ...person,
            artwork: {
                ...person.artwork,
                image: e.target.value
            }
        })
    }

    return (
        <>
            {/* 
    const[obj,setobj] = useState({
    ....your code
    })
    during updating obj using use state use ...obj in setobj */}
            <h1>This is Normal Form Object</h1>
            <label >
                First Name:
                <input
                    value={form.firstName}
                    onChange={e => {
                        setForm({
                            ...form,
                            firstName: e.target.value
                        });
                    }}
                />
            </label>
            <br />
            <label >
                Last Name:
                <input
                    value={form.lastName}
                    onChange={e => {
                        setForm({
                            ...form,
                            lastName: e.target.value
                        });
                    }}
                />
            </label>
            <br />
            <label >
                Email Id:
                <input
                    value={form.email}
                    onChange={e => {
                        setForm({
                            ...form,
                            email: e.target.value
                        });
                    }}
                />
            </label>
            <p>{form.firstName} {'|'} {form.lastName} {'|'} {form.email} </p>

            <hr />

            {/* this is example of Nested Obj for changing state using react */}
            <h1>This is Nested Form Object</h1>
            <label >
                Name:
                <input
                    value={person.name}
                    onChange={handleNameChange}
                />
            </label>
            <label >
                Title:
                <input
                    value={person.artwork.title}
                    onChange={handleTitleChange}
                />
            </label>
            <label >
                City:
                <input
                    value={person.artwork.city}
                    onChange={handleCityChange}
                />
            </label>
            <label >
                Image URL:
                <input
                    value={person.artwork.image}
                    onChange={handleImgChange}
                />
            </label>
            <p>
                <i>{person.artwork.title}</i>{' By '}{person.name}
                <br />
                located in {person.artwork.city}
            </p>
            <img src={person.artwork.image} alt={person.artwork.title} />
        </>
    )
}

export default UseStateInObj