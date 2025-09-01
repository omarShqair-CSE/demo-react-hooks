import React, { useState } from 'react'

function State() {
    const [count, setCount] = useState(0)
    const [text, setText] = useState('')

    const handleText = (e) => {
        setText(e.target.value)
    }

    return (
        <>
            <button className='btn btn-success' onClick={() => setCount(count + 1)}>+</button>
            <button className='btn btn-danger' onClick={() => setCount(count - 1)}>-</button>
            <input type='text' onChange={handleText} />
            <label>count is {count} and your input is {text}</label>
        </>
    )
}

export default State
