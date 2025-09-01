import React, { useReducer } from 'react'

function UseReducer() {
    const initValue = { count: 0 }
    const reducer = (state, action) => {
        switch (action.type) {
            case 'inc': return { count: state.count + 1 }
            case 'dec': return { count: state.count - 1 }
            case 'reset': return { count: 0 }
            default: return state
        }
    }
    const [state, dispatch] = useReducer(reducer, initValue)
    return (
        <>
            <h2>{state.count}</h2>
            <button onClick={() => dispatch({ type: 'inc' })}>+</button>
            <button onClick={() => { dispatch({ type: 'dec' }) }}>-</button>
            <button onClick={() => { dispatch({ type: 'reset' }) }}>Reset</button>
        </>
    )
}

export default UseReducer