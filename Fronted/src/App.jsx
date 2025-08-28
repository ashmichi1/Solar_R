import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Formulario } from './componentes/Formulario'
import ListaUsuarios from './componentes/ListaUsuarios'

function App() {
  return(<>
      <ListaUsuarios />
      <Formulario />
  </>)



}

export default App
