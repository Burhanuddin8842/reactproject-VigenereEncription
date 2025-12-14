import React, { useState } from 'react'
import Encform from './Encform'
import Decform from './Decform'

const App = () => {
  let [Enc, setEnc] = useState(true)
  let [dec, setDec] = useState(false)
  const Encryption = () => {
    if (dec) {
      setDec(false)
      setEnc(true)
    }
  }
  const Decryption = () => {
    if (Enc) {
      setEnc(false)
      setDec(true)
    }
  }
  return (
    <>
      <div className="w-screen h-screen bg-black select-none transition-all duration-300">
        <h1 className="capitalize text-4xl text-center font-bold h-[8vh] text-white p-2">Vinegere Encryption & Decrytion</h1>
        <nav className="flex justify-center items-center transition transition-all duration-300">
          <div className={`p-3 h-[8vh] select-none cursor-pointer ${Enc ? "bg-white" : "bg-black text-white"}`} onClick={Encryption}>
            <h2 className="text-xl font-sans">Encryption</h2>
          </div>
          <div className={`p-3 h-[8vh] select-none cursor-pointer ${dec ? "bg-white text-black" : "bg-black text-white"}`} onClick={Decryption}>
            <h2 className="text-xl font-sans">Decryption</h2>
          </div>
        </nav>
        <div className="bg-white h-[86vh]">
          {
            Enc ? <Encform/> : <Decform/>
          }
        </div>
      </div>
    </>
  )
}

export default App