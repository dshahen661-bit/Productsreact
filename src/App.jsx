import { useState } from 'react'
import './App.css'
import Products from './commponents/Products'

function App() {
  const [inpValue,setInpValue] =useState('')
 return (
  <div>
    <div>
      <input type="text" value={inpValue} onChange={(e)=>setInpValue(e.target.value)} />
    </div>
    <Products searchValue={inpValue} />
  </div>
 )
}

export default App
