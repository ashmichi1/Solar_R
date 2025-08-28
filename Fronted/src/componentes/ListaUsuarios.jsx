import React, {useState, useEffect} from 'react'

export default function ListaUsuarios() {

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
            <th>Apellido</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Password</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.first_name}</td>
              <td>{usuario.last_name}</td>
              <td>{usuario.email}</td>
              <td>{usuario.role}</td>
              <td>{usuario.password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

