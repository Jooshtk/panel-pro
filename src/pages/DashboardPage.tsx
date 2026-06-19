import { DashboardLayout } from '@/layouts/DashboardLayout'
import { AnalyticsCard } from '@/components/organisms/AnalyticsCard'
import { SalesLineChart } from '@/components/organisms/LineChart'
import { UsersBarChart } from '@/components/organisms/BarChart'
import { DollarSign, Users, TrendingUp, Wallet } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { fetchDashboardSummary } from '@/utils/api'

export default function DashboardPage() {
  const { data: summary, isLoading } = useQuery({
    queryKey: ['dashboardSummary'],
    queryFn: fetchDashboardSummary,
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Bienvenido de vuelta. Aquí están tus métricas en tiempo real.
            </p>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity shadow-md hover:shadow-lg">
            + Nuevo Reporte
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnalyticsCard 
                title="Ingresos Totales" 
                value={`$${summary?.totalRevenue?.toLocaleString() || '0'}`} 
                trend={12.5} 
                icon={DollarSign} 
                color="blue" 
              />
              <AnalyticsCard 
                title="Usuarios Totales" 
                value={summary?.totalUsers?.toString() || '0'} 
                trend={8.3} 
                icon={Users} 
                color="green" 
              />
              <AnalyticsCard 
                title="Tasa de Conversión" 
                value={`${summary?.conversionRate?.toFixed(1) || '0'}%`} 
                trend={-2.1} 
                icon={TrendingUp} 
                color="orange" 
              />
              <AnalyticsCard 
                title="Último Mes" 
                value={summary?.lastMonthUsers?.toString() || '0'} 
                trend={15.7} 
                icon={Wallet} 
                color="purple" 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 h-80">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
                  Ventas Mensuales
                </h3>
                <SalesLineChart />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 h-80">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
                  Crecimiento de Usuarios
                </h3>
                <UsersBarChart />
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}