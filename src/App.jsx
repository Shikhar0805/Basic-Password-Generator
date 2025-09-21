import { useState ,useCallback, useEffect,useRef} from 'react'
import './App.css'

function App() {
  const [length,setLength]=useState(8)
  const[num,setNum]=useState(false)
  const[char,setChar]=useState(false)
  const[password,setPassword]=useState('')


const passwordRef=useRef(null)


  const generatePassword=useCallback(()=>{
    let str='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
if(num)
str+='0123456789'
if(char)
  str+='!@#$%^&*()_+{}[]|:;<>?,./'
let pass=''
for(let i=0;i<length;i++)
{
  const rand=Math.floor(Math.random()*str.length)
  pass+=str[rand];
}
setPassword(pass)
  },[length,num,char,setPassword])

const copyPasswordToClipboard=useCallback(()=>{
window.navigator.clipboard.writeText(password)
passwordRef.current.select()
}
,[password])

  useEffect(()=>{
    generatePassword()
  },[length,num,char,generatePassword])
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800 '>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>

       <input type="text" value={password} className='outline-none w-full py-1 px-3 text-gray-700 bg-white' placeholder='Password' readOnly ref={passwordRef}/>
       <button onClick={copyPasswordToClipboard} className='outline-none bg-orange-500 text-white px-3 py-3 shrink-0'>Copy</button>
       </div>
       <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
        <input type="range" min={6} max={100} value={length} 
        className='cursor-pointer'
        onChange={(e)=>{setLength(Number(e.target.value))}}/>
        <label> Length: {length}</label>  
        </div>
        <div className="flex items-center gap-x-1"></div>
        <input type="checkbox" id="numberInput" checked={num} onChange={()=>{setNum((prev) => !prev);} }/>
        <label htmlFor="numberInput">Numbers</label>
        <input type="checkbox" id="charInput" checked={char} onChange={()=>{setChar((prev) => !prev);}}/>
        <label htmlFor="charInput">Characters</label>
    
    </div>   
    </div>
   
    </>
  )
}

export default App
