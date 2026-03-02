import { useParams, Link } from 'react-router-dom'

function Proyecto(){
    const { id } = useParams()

return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ color: '#5e6c84', textDecoration: 'none', marginBottom: '20px', display: 'inline-block', fontWeight: 'bold' }}>
        ← Volver al Tablero Principal
      </Link>
      
      <h1>Detalles del Proyecto #{id} </h1>
      <hr style={{ marginBottom: '20px' }} />
      
      <div style={{ padding: '20px', backgroundColor: '#e3fcef', border: '1px solid #abf5d1', borderRadius: '8px', color: '#006644' }}>
        <p>¡Navegación exitosa! Aquí construiremos las columnas TODO, IN PROGRESS y DONE para el proyecto {id}.</p>
      </div>
    </div>
  );
}

export default Proyecto;