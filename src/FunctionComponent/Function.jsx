import React from 'react'
import Prop from '../Demo/Prop'
import './Function.css'
import Count from '../Demo/Count'


function Function() {
  return (
    <>
    <Count/>
    <div className='fun'>This is Function Based Component</div>
    <Prop name="raju"/>
    </>
  )
}

export default Function