import { useCallback, useEffect, useState,useRef } from "react";

function App() {
  const passwordRef = useRef(null);
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKZXCVBNMqwertyuioasdfghjklzxcvbnm";
    if(numberAllowed) str+="1234567890";
    if(charAllowed) str+="!@#$%^&*";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyToClip = ()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }
  useEffect(()=>{
    passwordGenerator();
  },[length,charAllowed,numberAllowed,passwordGenerator]);
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-white bg-gray-700 pb-4 text-center">
        <h1 className="text-orange">Password Generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden bg-gray-400 my-2 ">
          <input
            type="text"
            value={password}
            className="outlin-none w-full py-1 px-3"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 rounded-lg cursor-pointer"
          onClick={copyToClip}
          >
          Copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2 mb-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              name="length"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer mt-2"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label htmlFor="length"> Length:{length}</label>
          </div>
          <input
          type="checkbox"
          name="number"
          className="cursor-pointer"
          defaultChecked={numberAllowed}
          id="numberInpt"
          onChange={()=>{
            setNumberAllowed((prev)=>!prev)
          }}
          />
          <label htmlFor="number">Numbers</label>
          <input
          type="checkbox"
          name="character"
          className="cursor-pointer"
          defaultChecked={numberAllowed}
          id="charInpt"
          onChange={()=>{
            setCharAllowed((prev)=>!prev)
          }}
          />
          <label htmlFor="character">Charaters</label>
        </div>
      </div>
    </>
  );
}

export default App;
