import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// import App from './App.jsx'
// import App from './App_props.jsx'
// import App from './App_pa.jsx'
// import App from './App_useState.jsx'
// import App from './components/App_food.jsx'
// import App from './App_food_main.jsx'
// import App from './App_food_main3.jsx'
// import App from './App_food_main4.jsx'
import App from './App_Bs5.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
