import React, {useState} from 'react'

export const Formulario = () => {

    const [form, setForm] = useState({ first_name: "", last_name: "" , email: "" , role: "" , password:"" })
    const [mensaje, setMensaje] = useState("");


     const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(""); // limpiar mensaje anterior

    try {
      const res = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setMensaje("✅ Usuario registrado con éxito!");
        setForm({ first_name: "", last_name: "" , email: "" , role: "" , password:"" }); // limpiar formulario
      } else {
        setMensaje("❌ Error al registrar usuario");
      }
    } catch (error) {
      console.error(error);
      setMensaje("⚠️ Error de conexión con el servidor");
    }
  };


  return (
    <>
        <h1>Form new usuario</h1>
         <form onSubmit={handleSubmit} >
            <input
                    type="text"
                    name="first_name"
                    placeholder="Nombre"
                     onChange={handleChange}
                    required
             />

             <input
                    type="text"
                     onChange={handleChange}
                    name="last_name"
                    placeholder="Apellido"
                    required
             />
              <input
                type="email"
                 onChange={handleChange}
                name="email"
                placeholder="Correo electrónico"
                required
             />
               <input
                    type="text"
                     onChange={handleChange}
                    name="role"
                    placeholder="role"
                    required
             />
             <button
          type="submit"
         
        >
          Registrar
        </button>

         </form>
    </>
  )
}
