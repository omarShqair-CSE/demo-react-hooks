import React from 'react'
import { createContext } from 'react'

const Mohammad = createContext()
const colorContext = createContext()

function MohammadProvider({ children }) {
    return (

        <Mohammad.Provider value={"test value"}>
            <colorContext.Provider value={'red'}>
                {children}
            </colorContext.Provider>
            {/* */}     </Mohammad.Provider>

    )
}
export { MohammadProvider, Mohammad, colorContext };