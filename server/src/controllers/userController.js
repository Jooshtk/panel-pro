import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    const safeUsers = users.map(({ password, ...user }) => user);
    res.json(safeUsers);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const { password, ...safeUser } = user;
    res.json(safeUser);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el usuario' });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, role, status } = req.body;
    const user = await prisma.user.create({
      data: { name, email, password, role, status }
    });
    const { password: _, ...safeUser } = user;
    
    // Emitir notificación en tiempo real
    const io = req.app.get('io');
    io.emit('userCreated', { 
      message: `👤 Nuevo usuario creado: ${name}`,
      user: safeUser
    });
    
    res.status(201).json(safeUser);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario' });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, status } = req.body;
    
    const user = await prisma.user.update({
      where: { id },
      data: { name, email, role, status }
    });
    
    const { password, ...safeUser } = user;
    
    // Emitir notificación en tiempo real
    const io = req.app.get('io');
    io.emit('userUpdated', { 
      message: `✏️ Usuario actualizado: ${name}`,
      user: safeUser
    });
    
    res.json(safeUser);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await prisma.user.delete({ where: { id } });
    
    // Emitir notificación en tiempo real
    const io = req.app.get('io');
    io.emit('userDeleted', { 
      message: `🗑️ Usuario eliminado: ${deletedUser.name}`,
      userId: id
    });
    
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
};