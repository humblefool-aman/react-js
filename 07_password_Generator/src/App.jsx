import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

// Cryptographically secure random integer
function secureRandomIndex(max) {
  const range = 2 ** 32
  const limit = range - (range % max)

  const randomValues = new Uint32Array(1)

  let randomNumber

  do {
    crypto.getRandomValues(randomValues)
    randomNumber = randomValues[0]
  } while (randomNumber >= limit)

  return randomNumber % max
}

function App() {
  const [length, setLength] = useState(8)
  const [numbers, setIncludeNumbers] = useState(false)
  const [symbols, setIncludeSymbols] = useState(false)
  const [password, setPassword] = useState('')

  // useRef Hook - Access password input element
  const passwordRef = useRef(null)

  // Generate secure password
  const generatePassword = useCallback(() => {

    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz'
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const numberChars = '0123456789'
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?'

    let characters = lowerCaseChars + upperCaseChars

    if (numbers) {
      characters += numberChars
    }

    if (symbols) {
      characters += symbolChars
    }

    let passwordArray = []

    // Guarantee at least one number
    if (numbers) {
      passwordArray.push(
        numberChars[secureRandomIndex(numberChars.length)]
      )
    }

    // Guarantee at least one symbol
    if (symbols) {
      passwordArray.push(
        symbolChars[secureRandomIndex(symbolChars.length)]
      )
    }

    // Fill remaining password length
    while (passwordArray.length < length) {
      const randomIndex = secureRandomIndex(characters.length)

      passwordArray.push(characters[randomIndex])
    }

    // Secure Fisher-Yates shuffle
    for (let i = passwordArray.length - 1; i > 0; i--) {
      const j = secureRandomIndex(i + 1)

      ;[passwordArray[i], passwordArray[j]] =
        [passwordArray[j], passwordArray[i]]
    }

    setPassword(passwordArray.join(''))

  }, [length, numbers, symbols])

  // Copy password
  const copyPasswordToClipboard = useCallback(async () => {
    if (!password) return

    try {
      await navigator.clipboard.writeText(password)
      passwordRef.current?.select()
    } catch (error) {
      console.error('Failed to copy password:', error)
    }
  }, [password])

  // Automatically generate password
  useEffect(()=>{
    generatePassword()
  },[generatePassword] )

  return (
    <>
    

    <div className="w-full max-w-md mx-auto p-6 shadow-md rounded-lg px-4 py-3 my-8 bg-red-800 text-white">
        <h1 className="text-3xl text-center text-white font-bold">Password Generator</h1>

      {/* Password Input */}
      <div className="flex shadow rounded-lg overflow-hidden mb-4 mx-4 bg-white text-black">
        <input
          type="text"
          value={password}
          readOnly
          className="outline-none w-full px-3 py-1 "
          placeholder="Password"
          ref = {passwordRef}
        />
        <button onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
          Copy
        </button>
      </div>

       {/* Password Settings */}
      <div className='flex text-sm gap-x-2'>
         {/* Length */}
        <div className='flex items-center gap-x-1'> 
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              className='cursor-pointer'
              onChange={(e)=>{setLength(Number(e.target.value))}}
            />
            <label>Length : {length}</label>
        </div>

        {/* Numbers */}
        <div className='flex items-center gap-x-1'>
          <input
              type = "checkbox"
              checked={numbers}
              id ="numberInput"
              onChange={()=>{ setIncludeNumbers((prev) => !prev)}}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>

         {/* Symbols */}
        <div className='flex items-center gap-x-1'>
          <input
              type = "checkbox"
              checked={symbols}
              id ="symbolInput"
              onChange={()=>{ setIncludeSymbols((prev) => !prev)}}
          />
          <label htmlFor="symbolInput">Symbols</label>
        </div>

      </div>
    </div>
    
    </>
  )
}

export default App
