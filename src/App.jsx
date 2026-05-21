// import { useState } from 'react'
import './App.css'
import NavPar from './component/navPar'
import ContentOne from './component/contentOne'
import LinkIput from './component/linkInput'
import Post from './component/post'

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

      {/* link input */}
      <LinkIput />
      {/* link input */}

      {/* post */}
      <Post />
      {/* post */}

      <span className='grae'></span>
    </div>
    </>
  )
}


export default App
