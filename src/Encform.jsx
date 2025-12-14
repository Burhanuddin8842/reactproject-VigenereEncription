import React, { useState } from 'react'

const Encform = () => {
    let [key, setKey] = useState('')
    let [keyArray,setKeyArray] = useState([])
    return (
        <>
            <div className="w-full h-full">
                <h1 className="text-xl text-center underline">Encryption Form</h1>
                <form action="" className='my-2' netlify>
                    <div className="grid grid-cols-2">

                    <div className="my-2 flex gap-3 p-3 col-span-1 mx-auto">
                        <label htmlFor="key">Key:</label>
                        <input type="text" className='outline-0 px-1 border rounded uppercase' value={key} onChange={} autoFocus/>
                    </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Encform