import React, { useState } from 'react'
import ChildComponent from './ChildComponent'

function ParentComponent() {
    const [users] = useState([
        { id: 1, name: "Omar", age: 25 },
        { id: 2, name: "Ahmad", age: 30 },
        { id: 3, name: "Mohammad", age: 23 },
        { id: 4, name: "Ameer", age: 15 }
    ])
    return (
        <>
            <h2>Parent Component</h2>
            <ChildComponent users={users} />
        </>
    )
}

export default ParentComponent



