import React, { useState } from 'react'
import B from './B'


function A() {

  const [x, setstate] = useState(10);
  return (
    <>
      <h1>Hello</h1>
      <h1>Hello545k</h1>
      <B name={x} />
    </>
  )
}

export default A;
