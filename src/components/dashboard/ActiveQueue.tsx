import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import useMainStore from '@/stores/main'
import { ScrollArea } from '@/components/ui/scroll-area'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function ActiveQueue() {
  const { appointments, vehicles, services, updateAppointmentStatus } =
    useMainStore()

  const activeAppointments = appointments
    .filter((app) => ['aguardando', 'lavando', 'secando'].includes(app.status))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aguardando':
        return 'bg-yellow-500 hover:bg-yellow-600'
      case 'lavando':
        return 'bg-blue-500 hover:bg-blue-600'
      case 'secando':
        return 'bg-orange-500 hover:bg-orange-600'
      default:
        return 'bg-gray-500'
    }
  }

  const getNextStatus = (status: string): any => {
    if (status === 'aguardando') return 'lavando'
    if (status === 'lavando') return 'secando'
    if (status === 'secando') return 'finalizado'
    return status
  }

  return (
    <Card className="col-span-1 lg:col-span-3 h-full">
      <CardHeader>
        <CardTitle>Fila de Atendimento</CardTitle>
        <CardDescription>Veículos sendo atendidos no momento.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-4">
            {activeAppointments.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum veículo na fila no momento.
              </div>
            ) : (
              activeAppointments.map((app) => {
                const vehicle = vehicles.find((v) => v.id === app.vehicleId)
                const service = services.find((s) => s.id === app.serviceId)

                return (
                  <div
                    key={app.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-card hover:shadow-sm transition-shadow gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-semibold flex items-center gap-2">
                        {vehicle?.model}
                        <Badge
                          variant="outline"
                          className="text-xs font-normal"
                        >
                          {vehicle?.plate}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {service?.name} • Chegada:{' '}
                        {format(new Date(app.date), 'HH:mm', { locale: ptBR })}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                      <Badge
                        className={`${getStatusColor(app.status)} capitalize cursor-pointer`}
                        onClick={() =>
                          updateAppointmentStatus(
                            app.id,
                            getNextStatus(app.status),
                          )
                        }
                      >
                        {app.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground hidden sm:inline-block">
                        Est.{' '}
                        {format(new Date(app.estimatedFinishTime), 'HH:mm', {
                          locale: ptBR,
                        })}
                      </span>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
