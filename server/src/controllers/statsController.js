import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getSalesStats = async (req, res) => {
  try {
    // Obtener datos de ventas y usuarios agrupados por mes
    const salesData = await prisma.sales.findMany({
      orderBy: { month: 'asc' }
    });
    res.json(salesData);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
};

export const getDashboardSummary = async (req, res) => {
  try {
    // Obtener métricas generales
    const totalUsers = await prisma.user.count();
    const totalSales = await prisma.sales.aggregate({
      _sum: { sales: true }
    });
    const totalRevenue = totalSales._sum.sales || 0;
    
    // Obtener usuarios del último mes (simplificado)
    const lastMonthUsers = await prisma.user.count({
      where: {
        createdAt: {
          gte: new Date(new Date().setMonth(new Date().getMonth() - 1))
        }
      }
    });

    res.json({
      totalUsers,
      totalRevenue,
      lastMonthUsers,
      conversionRate: totalUsers > 0 ? (lastMonthUsers / totalUsers) * 100 : 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener resumen del dashboard' });
  }
};