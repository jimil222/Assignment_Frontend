import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { FormDataProvider } from './context/FormDataContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <FormDataProvider>
    <App />
  </FormDataProvider>
  </BrowserRouter>,
)
