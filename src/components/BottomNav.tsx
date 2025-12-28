import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Calendar,
  Users,
  Briefcase,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function BottomNav() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Início', icon: LayoutDashboard },
    { path: '/agendamentos', label: 'Agenda', icon: Calendar },
    { path: '/clientes', label: 'Clientes', icon: Users },
    { path: '/servicos', label: 'Serviços', icon: Briefcase },
    { path: '/configuracoes', label: 'Ajustes', icon: Settings },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t bg-background px-2 pb-safe md:hidden shadow-[0_-1px_3px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              'flex flex-col items-center justify-center space-y-1 p-2 transition-colors',
              isActive
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <item.icon className={cn('h-5 w-5', isActive && 'fill-current')} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
