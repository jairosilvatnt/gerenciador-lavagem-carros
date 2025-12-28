import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Car, Timer, DollarSign, Activity } from 'lucide-react'
import useMainStore from '@/stores/main'
import { isToday } from 'date-fns'

export function KPICards() {
  const { appointments } = useMainStore()

  const todayAppointments = appointments.filter((app) =>
    isToday(new Date(app.date)),
  )
  const ongoing = appointments.filter((app) =>
    ['lavando', 'secando', 'aguardando'].includes(app.status),
  )
  const finishedToday = todayAppointments.filter(
    (app) => app.status === 'finalizado',
  )

  const totalRevenue = finishedToday.reduce((acc, curr) => acc + curr.price, 0)

  // Simplified average time calc
  const averageTime = '45 min'

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Serviços Hoje</CardTitle>
          <Car className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{todayAppointments.length}</div>
          <p className="text-xs text-muted-foreground">
            {finishedToday.length} finalizados
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{ongoing.length}</div>
          <p className="text-xs text-muted-foreground">+2 na fila de espera</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Faturamento Diário
          </CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R$ {totalRevenue.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            +15% em relação a ontem
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Média de Tempo</CardTitle>
          <Timer className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageTime}</div>
          <p className="text-xs text-muted-foreground">Por lavagem</p>
        </CardContent>
      </Card>
    </div>
  )
}
