import React, { useState, useCallback, useEffect, useRef } from 'react';

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");
  const [includeNumb, setIncludeNumb] = useState(true);
  const [includeChar, setIncludeChar] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // useRef hook to get a reference to the password input field
  const passwordRef = useRef(null);

  // useCallback for memoizing the password generation logic
  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumb) str += "0123456789";
    if (includeChar) str += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
    setIsCopied(false); // Reset copied state on new password generation
  }, [length, includeNumb, includeChar]); // Dependencies: re-run only if these change

  // useCallback for memoizing the copy-to-clipboard logic
  const copyPasswordToClipboard = useCallback(() => {
    // Select the text for visual feedback
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 101); // Select a practical range

    // Write to clipboard
    window.navigator.clipboard.writeText(password);

    // Set feedback state and reset after 2 seconds
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }, [password]);

  // useEffect to generate a new password whenever dependencies change
  useEffect(() => {
    generatePassword();
  }, [length, includeNumb, includeChar, generatePassword]);

  return (
    // Centering container for the whole page
    <div className="w-full p-10 bg-gray-900 flex items-center justify-center font-sans">

      {/* Main generator card */}
      <div className="w-full max-w-lg mx-auto shadow-2xl rounded-xl px-6 py-8 bg-gray-800">

        <h1 className="text-white text-center text-3xl font-bold mb-6 underline">
          03-Password
          Generator
        </h1>

        {/* Password display and copy button section */}
        <div className="flex shadow rounded-lg overflow-hidden mb-6">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            className="outline-none w-full py-3 px-4 bg-gray-700 text-white text-lg"
            placeholder="Generated password"
            readOnly
          />
          <button
            onClick={copyPasswordToClipboard}
            className={`outline-none px-4 py-2 shrink-0 font-medium transition-colors duration-300
                        ${isCopied
                            ? 'bg-green-600 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Controls section for length, numbers, and characters */}
        <div className="flex flex-col sm:flex-row text-sm gap-y-4 sm:gap-x-6 items-center text-orange-400">

          {/* Length Slider */}
          <div className="flex items-center gap-x-2 flex-grow">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="cursor-pointer w-full accent-blue-500"
            />
            <label className="font-semibold text-lg whitespace-nowrap">Length: {length}</label>
          </div>

          {/* Numbers Checkbox */}
          <div className="flex items-center gap-x-2">
            <input
              id="numberInput"
              type="checkbox"
              checked={includeNumb}
              onChange={() => setIncludeNumb((prev) => !prev)}
              className="w-5 h-5 cursor-pointer accent-blue-500"
            />
            <label htmlFor="numberInput" className="cursor-pointer text-lg">Numbers</label>
          </div>

          {/* Characters Checkbox */}
          <div className="flex items-center gap-x-2">
            <input
              id="charInput"
              type="checkbox"
              checked={includeChar}
              onChange={() => setIncludeChar((prev) => !prev)}
              className="w-5 h-5 cursor-pointer accent-blue-500"
            />
            <label htmlFor="charInput" className="cursor-pointer text-lg">Characters</label>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PasswordGenerator;