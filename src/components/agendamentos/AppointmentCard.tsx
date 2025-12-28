import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Appointment, Vehicle, Customer, Service } from '@/types/index'
import { CalendarClock, Car, User } from 'lucide-react'
import useMainStore from '@/stores/main'

interface AppointmentCardProps {
  appointment: Appointment
  vehicle?: Vehicle
  customer?: Customer
  service?: Service
}

export function AppointmentCard({
  appointment,
  vehicle,
  customer,
  service,
}: AppointmentCardProps) {
  const { updateAppointmentStatus } = useMainStore()

  const getStatusVariant = (
    status: string,
  ): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
      case 'finalizado':
        return 'default' // Using default for success-like in this theme
      case 'cancelado':
        return 'destructive'
      case 'aguardando':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const statusLabels: Record<string, string> = {
    aguardando: 'Aguardando',
    lavando: 'Lavando',
    secando: 'Secando',
    finalizado: 'Finalizado',
    cancelado: 'Cancelado',
  }

  return (
    <Card className="overflow-hidden hover:shadow-md transition-all">
      <CardHeader className="p-4 bg-muted/30 pb-2">
        <div className="flex justify-between items-start">
          <Badge
            variant={getStatusVariant(appointment.status)}
            className="capitalize mb-2"
          >
            {statusLabels[appointment.status]}
          </Badge>
          <span className="text-sm font-semibold text-primary">
            R$ {appointment.price.toFixed(2)}
          </span>
        </div>
        <CardTitle className="text-lg flex items-center gap-2">
          <Car className="h-4 w-4 text-muted-foreground" />
          {vehicle?.model}{' '}
          <span className="text-sm font-normal text-muted-foreground">
            ({vehicle?.plate})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          {customer?.name}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarClock className="h-4 w-4" />
          {format(new Date(appointment.date), "dd 'de' MMM 'às' HH:mm", {
            locale: ptBR,
          })}
        </div>
        <div className="text-sm font-medium bg-muted/50 p-2 rounded">
          {service?.name}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        {appointment.status === 'aguardando' && (
          <Button
            className="w-full h-8"
            size="sm"
            onClick={() => updateAppointmentStatus(appointment.id, 'lavando')}
          >
            Iniciar
          </Button>
        )}
        {appointment.status === 'lavando' && (
          <Button
            className="w-full h-8"
            size="sm"
            variant="secondary"
            onClick={() => updateAppointmentStatus(appointment.id, 'secando')}
          >
            Secar
          </Button>
        )}
        {appointment.status === 'secando' && (
          <Button
            className="w-full h-8"
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() =>
              updateAppointmentStatus(appointment.id, 'finalizado')
            }
          >
            Finalizar
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
