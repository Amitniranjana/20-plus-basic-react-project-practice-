import React from 'react'
import { useState,useCallback ,useEffect,useRef} from 'react'
const PasswordGenerator = () => {
  const [length , setLength]=useState(8);
  const [password , setPassword]=useState("chytru")
  const [includeNumb ,setIncludeNumb]=useState(false);
  const [includeChar ,setIncludeChar]=useState(false);

 const generatePassword = useCallback(() => {
  let charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  if(includeNumb){
    charset +='0123456789';
  }
   if (includeChar) {
      charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    }
    let newPassword =" ";
    for(let i=0;i<length;i++){
      const randomInd=Math.floor(Math.random()*charset.length);
      newPassword +=charset.charAt(randomInd);
    }
    setPassword(newPassword);
 },[setPassword ,length,includeChar,includeNumb])
   useEffect(() => {
 generatePassword();
  }, [length, includeChar, includeNumb, generatePassword])
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  return (
    <>
      <h1 className="text-3xl font-bold underline p-8">
        Password Generator
      </h1>

      <div className="h-40 w-105 bg-amber-800 p-3 items-center justify-center">
       <div className='flex'>
         <input
          type="text"
          value={password}
          className="w-80 h-10 px-3 bg-amber-100 text-black rounded m-1"
          placeholder="Generated password will appear here"
          readOnly
        />

        <button onClick={copyPasswordToClipboard} className='m-1'>copy</button>
       </div>

<div className='flex'>
   <input min={6} max={99} value={length}  onChange={(e)=>setLength(e.target.value)} type="range" />
   <label htmlFor="">length:{length}</label>
  <input id='numb' checked={includeNumb} onChange={()=>setIncludeNumb((prev)=>!prev)} type="checkbox"/>
  <label htmlFor="numb">number</label>
  <input id='char' checked={includeChar} onChange={()=>setIncludeChar((prev)=>!prev)} type="checkbox" />
  <label htmlFor="char">char</label>

</div>
      </div>

    </>
  )
}

export default PasswordGenerator





// import React, { useState, useCallback } from 'react';
// import { Copy, Check } from 'lucide-react';

// const PasswordGenerator = () => {
//   const [password, setPassword] = useState('GexyrBTEIXssGIJHV');
//   const [length, setLength] = useState(17);
//   const [includeNumbers, setIncludeNumbers] = useState(false);
//   const [includeCharacters, setIncludeCharacters] = useState(false);
//   const [copied, setCopied] = useState(false);

//   const generatePassword = useCallback(() => {
//     let charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

//     if (includeNumbers) {
//       charset += '0123456789';
//     }

//     if (includeCharacters) {
//       charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
//     }

//     let newPassword = '';
//     for (let i = 0; i < length; i++) {
//       newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
//     }

//     setPassword(newPassword);
//   }, [length, includeNumbers, includeCharacters]);

//   const copyToClipboard = async () => {
//     try {
//       await navigator.clipboard.writeText(password);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch (err) {
//       console.error('Failed to copy password:', err);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-2xl shadow-2xl">
//       {/* Password Display */}
//       <div className="bg-gray-100 rounded-lg p-4 mb-6 flex items-center justify-between">
//         <span className="text-orange-500 font-mono text-lg font-semibold break-all flex-1 mr-3">
//           {password}
//         </span>
//         <button
//           onClick={copyToClipboard}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
//         >
//           {copied ? (
//             <>
//               <Check size={18} />
//               copied
//             </>
//           ) : (
//             <>
//               <Copy size={18} />
//               copy
//             </>
//           )}
//         </button>
//       </div>

//       {/* Length Slider */}
//       <div className="mb-6">
//         <div className="flex items-center gap-4 mb-2">
//           <span className="text-orange-400 font-medium">Length ({length})</span>
//         </div>
//         <div className="relative">
//           <input
//             type="range"
//             min="4"
//             max="50"
//             value={length}
//             onChange={(e) => setLength(parseInt(e.target.value))}
//             className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
//           />
//         </div>
//       </div>

//       {/* Checkboxes */}
//       <div className="flex gap-6 mb-6">
//         <label className="flex items-center gap-2 text-orange-400 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={includeNumbers}
//             onChange={(e) => setIncludeNumbers(e.target.checked)}
//             className="w-4 h-4 rounded border-2 border-gray-500 bg-gray-700 checked:bg-blue-600 checked:border-blue-600"
//           />
//           <span className="font-medium">Numbers</span>
//         </label>

//         <label className="flex items-center gap-2 text-orange-400 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={includeCharacters}
//             onChange={(e) => setIncludeCharacters(e.target.checked)}
//             className="w-4 h-4 rounded border-2 border-gray-500 bg-gray-700 checked:bg-blue-600 checked:border-blue-600"
//           />
//           <span className="font-medium">Characters</span>
//         </label>
//       </div>

//       {/* Generate Button */}
//       <button
//         onClick={generatePassword}
//         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
//       >
//         Generate New Password
//       </button>

//       <style jsx>{`
//         .slider::-webkit-slider-thumb {
//           appearance: none;
//           width: 20px;
//           height: 20px;
//           border-radius: 50%;
//           background: #3b82f6;
//           cursor: pointer;
//         }

//         .slider::-moz-range-thumb {
//           width: 20px;
//           height: 20px;
//           border-radius: 50%;
//           background: #3b82f6;
//           cursor: pointer;
//           border: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default PasswordGenerator;
