import express, { Application } from 'express';
import cors from 'cors';
import clienteRoutes from './routes/cliente.routes';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// --- CAMBIA ESTO AQUÍ ---
app.use(cors({
  origin: 'http://localhost:4200', // Esta es la dirección donde vive tu Angular
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
// ------------------------

app.use(express.json());

app.use('/api/clientes', clienteRoutes);

app.listen(PORT, () => {
  console.log(`[ms-clientes] corriendo en http://localhost:${PORT}`);
});