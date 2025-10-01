import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Boton from './components/Clase 3/Boton'
import Lista from './components/Clase 3/ListaEstudiantes'
import Estudiantes from './components/Clase 3/Estudiante'
import Listadoprops from './components/Listado'
import Footer from './components/Footer'
import Header from  './components/Header'
import Main from './components/Main'
import BotonEst from './components/Clase 3/BotonEstado'
import Formulario from './components/Clase 4/FormularioControlado'
import FormularioControlado from './components/Clase 4/FormularioControlado'
import Carrito from './components/Clase 4/Carrito'
import Clicker from './components/Clase 5/Clicker'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      
      <Main />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
         
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
        <Carrito/>
        <Clicker/>
        <FormularioControlado/>
        <BotonEst />
        <Estudiantes />
        <Lista nombre="Mister" edad="68"/>
        <Lista nombre="OM7" edad="70"/>
        <Boton />
         <Listadoprops />
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    
    
      <Footer />
    
    
    </>

  )
}

export default App
