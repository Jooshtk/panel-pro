import { Home, Users, Settings, BarChart, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: BarChart, label: 'Analytics', href: '/analytics' },
  { icon: Users, label: 'Usuarios', href: '/users' },
  { icon: Settings, label: 'Ajustes', href: '/settings' },
]

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Panel PRO
        </h1>
      </div>
      <nav className="space-y-1 px-4 flex-1">
        {menuItems.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <item.icon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {item.label}
            </span>
          </motion.a>
        ))}
      </nav>
      <div className="absolute bottom-6 left-0 w-full px-4">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )
}