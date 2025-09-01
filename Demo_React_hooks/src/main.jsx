import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MohammadProvider } from './components/useContext'
import State from './components/State.jsx'
import { UseMemo1 } from './components/useMemo1.jsx'
import UseReducer from './components/UseReducer.jsx'
import ParentComponent from './components/ParentComponent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <MohammadProvider>
      <App />
      <State />
      <UseMemo1 />
      <UseReducer />
      <ParentComponent />
    </MohammadProvider>
  </StrictMode>,
)
