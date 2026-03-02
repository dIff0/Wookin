import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { prisma } from './lib/prisma.js'; // Importamos el cliente ya configurado

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.get('/api/proyectos', async (req, res) => {
  try {
    const proyectos = await prisma.proyecto.findMany();
    res.json(proyectos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});


// Crear un nuevo proyecto
app.post('/api/proyectos', async (req, res)=>{
    try {
        let user = await prisma.user.findFirst();
        if(!user){
            user = await prisma.user.create({
                data: {
                    nombre: 'Marcelo',
                    email: 'Marcelo@wookin.com',
                    password: '123',
                }
            });
        }
        const {nombre, descripcion} = req.body;

        //guardamos el proyecto
        const nuevoProyecto = await prisma.proyecto.create({
            data: {
                nombre,
                descripcion,
                creadoPorId: user.id,
            }
        });
        res.json(nuevoProyecto);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el proyecto' });
    }
})

//Crear ticket
app.post('/api/tickets', async (req, res)=>{
    try{
        const {titulo, descripcion, estado, projectId} = req.body;
        const nuevoTicket = await prisma.ticket.create({
            data: {
                titulo,
                descripcion,
                estado,
                projectId,
            }
        });
        res.json(nuevoTicket);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el ticket' });
    }
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});