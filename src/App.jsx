import { useState, useCallback, useEffect, useRef} from "react";


function App() {
const[length, setLength] = useState(8);
const [numAllowed, setNumAllowed] = useState(false);
const [charAllowed, setCharAllowed] = useState(false);
const [password, setPassword] = useState("");

//ref hook
const passwordRef = useRef(""); // ye ek reference create karta hai jisse hum kisi bhi element ko refer kar sakte hai aur uske properties ko access kar sakte hai

const passwordGenerator = useCallback(()=>{//it memorises the function and only re-creates it if the password changes
let pass ="";
let str = " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

if(numAllowed) str += "0123456789";
if(charAllowed) str += "!@#$%^&*()_+";

for(let i=1;i<=length; i++){
  let char = (Math.random() * str.length);
pass += str.charAt(char);
}

setPassword(pass);

},[length, numAllowed, charAllowed, setPassword]); 

const copyPasswordToClipboard = useCallback(()=>{ 
  passwordRef.current?.select();
  passwordRef.current?.setSelectionRange(0, 999);
  window.navigator.clipboard.writeText(password);
},[password]);

useEffect(()=>{ // jab bhi page load hota hai toh first time pe ye call hota hai aur jab bhi dependencies (length, numAllowed, charAllowed )change hote hai toh ye call hota hai 
  passwordGenerator();
},[length, numAllowed, charAllowed, passwordGenerator]);

  return (

    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px4 my-8 text-orange-500 bg-gray-800 p-4" >
          <h1 className="text-white text-center ">Password Generator</h1>
          <div className="flex shadow-md rounded-lg overflow-hidden mb-4">
             <input type="text" value={password} className="outline-none w-full px-3 py-1 bg-white" placeholder="Password" readOnly
             ref={passwordRef} />

             <button onClick={copyPasswordToClipboard} className=" outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Copy</button>

          </div>
          <div className="flex text-sm gap-x-2">
             <div className="flex items-center gap-x-1">
                 <input type="range" min={6} max={100} value={length} className="cursor-pointer" onChange={(e)=>{setLength(e.target.value)}} />
                 <label>Length: {length}</label>
             </div>
             <div className="flex items-center gap-x-1">
                 <input type="checkbox" defaultChecked={numAllowed} id="numberInput" onChange={()=>{setNumAllowed((prev)=>!prev)}} />
                 <label htmlFor="numberInput">Numbers</label>
             </div>
             <div className="flex items-center gap-x-1">
                 <input type="checkbox" defaultChecked={charAllowed} id="characterInput" onChange={()=>{setCharAllowed((prev)=>!prev)}} />
                 <label htmlFor="characterInput">Characters</label>
             </div>
          </div>
    </div>
  );
}

export default App;