import React from 'react'
import C from './C';

export default function B({name}) {
  return (
      <>
        <h1>sumi {name}</h1>
        <h1>sumi</h1>  
        <C surname= {name}/>
      </>
    
  )
}
