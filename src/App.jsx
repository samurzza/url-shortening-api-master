import { useState } from 'react'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)


  return (
    <>
      <div className="navPar">
        <div className="text">
          <img src="../images/logo.svg" alt="" />
          <p>Featurest</p>
          <p>Pricing</p>
          <p>Resources</p>
        </div>

        <div className="loInOrLogUp">
          <button>LoiIn</button>
          <button>Login Up</button>
        </div>
      </div>
    </>
  )
}


export default App
