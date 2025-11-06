import React from 'react'
import { useState } from 'react'

function App() {
  let [counter, setCounter] = useState(0);

  const IncrementCounter = () => {
    if (counter < 25) {
      setCounter(counter + 1)
    }
  }

  const DecrementCounter = () => {
    if (counter > 0 ) {
      setCounter(counter - 1)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-zinc-500 h-[300px] w-[300px] text-2xl text-white flex flex-col items-center justify-center rounded-lg shadow-lg space-y-4">
        
        <h1 className='text-4xl text-black'>Counter:{counter}</h1>
        
        <div className="flex gap-3 mt-10">
          <button className="bg-white text-gray-500 font-semibold px-3 py-1 rounded hover:bg-amber-100 transition" onClick={IncrementCounter}>
            Increment
          </button>
          <button className="bg-white text-gray-500 font-semibold px-3 py-1 rounded hover:bg-amber-100 transition" onClick={DecrementCounter}>
            Decrement
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
