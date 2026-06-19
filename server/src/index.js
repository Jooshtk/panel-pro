import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';
import { createServer } from 'http';
import { Server } from 'socket.io';

import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Crear servidor HTTP y Socket.io
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/stats', statsRoutes);

// Ruta raíz y health check
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Backend del Panel PRO funcionando correctamente',
    endpoints: {
      health: '/api/health',
      users: '/api/users',
      auth: '/api/auth',
      stats: '/api/stats'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando PRO MAX' });
});

// --- CONFIGURACIÓN DE SOCKET.IO ---
io.on('connection', (socket) => {
  console.log(`🔗 Cliente conectado: ${socket.id}`);

  // Escuchar eventos del cliente (si quieres)
  socket.on('disconnect', () => {
    console.log(`❌ Cliente desconectado: ${socket.id}`);
  });
});

// Exponer io para usarlo en los controladores
app.set('io', io);

// Iniciar servidor
httpServer.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📡 Socket.io corriendo en ws://localhost:${PORT}`);
});

// Manejo de cierre graceful
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  console.log('🛑 Servidor detenido');
  process.exit(0);
});