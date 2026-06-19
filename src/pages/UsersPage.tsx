import { DashboardLayout } from '@/layouts/DashboardLayout'
import { UsersTable } from '@/components/organisms/UsersTable'

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Gestión de Usuarios</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Administra todos los usuarios de tu plataforma.
          </p>
        </div>
        <UsersTable />
      </div>
    </DashboardLayout>
  )
}