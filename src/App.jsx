// import { useState } from 'react'
import './App.css'
import NavPar from './component/navPar'
import ContentOne from './component/contentOne'
import LinkIput from './component/linkInput'

function App() {
  // const [count, setCount] = useState(0)


  return (
    <>
    <div className="grid" >
      {/* nav par */}
        <NavPar />
      {/* nav par */}
      
      {/* contet */}
      <ContentOne />
      {/* contet */}

      <LinkIput />

      <span className='grae'></span>
    </div>
    </>
  )
}


export default App
