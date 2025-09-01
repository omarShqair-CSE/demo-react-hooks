import React, { useContext } from 'react'
import { colorContext, Mohammad } from './components/useContext'

function App() {
  const value = useContext(Mohammad)
  const valueColor = useContext(colorContext)

  return (
    <>
      <h2>value from context {value}</h2>
      <h3>value of color is {valueColor}</h3>

    </>
  )
}

export default App
