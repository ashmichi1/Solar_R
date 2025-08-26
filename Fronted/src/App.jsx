import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    const fetchUsuarios = async () => {
      const response = await fetch('http://localhost:3000/usuarios')
      const data = await response.json()
      setUsuarios(data)
    }
    fetchUsuarios()
  }, [])

  return (
    <>
      <h1>Lista de Usuarios</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.first_name}</td>
              <td>{usuario.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </>
  )
}

export default App
