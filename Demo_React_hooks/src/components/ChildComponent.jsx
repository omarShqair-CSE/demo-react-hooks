import React from 'react'

function ChildComponent(props) {
    return (
        <>
            <h3>ChildComponent</h3>
            <>
                {
                    props.users.map((e) => (
                        <p key={e.id}>
                            {e.name} - {e.age} years old
                        </p>
                    ))
                }
            </>
        </>
    )
}

export default ChildComponent

