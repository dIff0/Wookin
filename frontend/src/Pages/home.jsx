import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [proyectos, setProyectos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/proyectos')
      .then(respuesta => respuesta.json())
      .then(datos => setProyectos(datos))
      .catch(error => console.error("Error al cargar:", error));
  }, []);

  const crearProyecto = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await fetch('http://localhost:3000/api/proyectos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, descripcion }),
      });

      if (respuesta.ok) {
        const nuevoProyecto = await respuesta.json();
        setProyectos([...proyectos, nuevoProyecto]);
        setNombre('');
        setDescripcion('');
      }
    } catch (error) {
      console.error("Error de red:", error);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Tablero de Proyectos</h1>
      <hr style={{ marginBottom: '20px' }} />

      <div style={{ backgroundColor: '#f4f5f7', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3 style={{ marginTop: 0, color: '#172b4d' }}>Crear Nuevo Proyecto</h3>
        <form onSubmit={crearProyecto} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Nombre del proyecto" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #dfe1e6', fontSize: '14px' }}
          />
          <textarea 
            placeholder="Descripción corta" 
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            rows="3"
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #dfe1e6', resize: 'vertical', fontSize: '14px' }}
          />
          <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#0052cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', alignSelf: 'flex-start' }}>
            + Añadir Proyecto
          </button>
        </form>
      </div>

      {proyectos.length === 0 ? (
        <p>No hay proyectos aún o cargando...</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {proyectos.map((proyecto) => (
            <div key={proyecto.id} style={{ border: '1px solid #dfe1e6', padding: '15px', borderRadius: '8px', boxShadow: '0 1px 1px rgba(9, 30, 66, 0.25)', backgroundColor: 'white' }}>
              <Link to={`/proyecto/${proyecto.id}`} style={{ textDecoration: 'none' }}>
                <h2 style={{ margin: '0 0 10px 0', color: '#0052cc', fontSize: '18px' }}>
                  {proyecto.nombre} 🔗
                </h2>
              </Link>
              <p style={{ margin: 0, color: '#5e6c84', fontSize: '14px' }}>{proyecto.descripcion}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;