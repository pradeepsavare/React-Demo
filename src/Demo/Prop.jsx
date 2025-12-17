import React from 'react'
import './Demo.css'

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'link',
  imageSize: 130,
};

const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
];

function Prop(props) {
    const listItems = products.map(
        p =>
            <li key={p.id} 
                style={{
        color: p.isFruit ? 'magenta' : 'darkgreen'
            }}>{p.title}</li>
    )

  return (
    <>
    <div className="demo">this name comming from props , {props.name}..</div>
    <div style={{alignItems: "center",display:"flex",justifyContent: "center"}}>
    <h1 className="text">{user.name}</h1>
    <img src={user.imageUrl} alt={'photo of the user' + user.name } style={{width: user.imageSize,
        height: user.imageSize,borderRadius: "50%"
    }}/>
    </div>
    <div>
        <h2>List</h2>
        <ul>{listItems}</ul>
    </div>
    </>
  )
}

export default Prop