import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Msg from '../../rfc/Msg'
import './App.css'
import A from '../../rcc/A'
import B from '../../rfc/B'
import Functional from './Functional.jsx'



function Std(){
    const [x, setX]= useState(10);
    const [y, setY]= useState(['a','b']);

  return (
  <>
    <strong>Sumitra{x}{y}, </strong>
    <Msg name={x}/>
    <A/>
    <B mentor={'sumitra'}/>
  </>
  )
  
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React+Sonu</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
      <h1>Hello ggg
        <Std/>
        <Functional/></h1>
    </>
  )
}

export default App
