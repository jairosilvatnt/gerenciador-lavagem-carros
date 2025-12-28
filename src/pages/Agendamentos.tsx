import { useState } from 'react'
import useMainStore from '@/stores/main'
import { AppointmentCard } from '@/components/agendamentos/AppointmentCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { NewAppointmentDialog } from '@/components/agendamentos/NewAppointmentDialog'

export default function Agendamentos() {
  const { appointments, vehicles, customers, services } = useMainStore()
  const [filter, setFilter] = useState('')

  const filteredAppointments = appointments
    .filter((app) => {
      const customer = customers.find((c) => c.id === app.customerId)
      const vehicle = vehicles.find((v) => v.id === app.vehicleId)
      const searchString =
        `${customer?.name} ${vehicle?.model} ${vehicle?.plate}`.toLowerCase()
      return searchString.includes(filter.toLowerCase())
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const todoAppointments = filteredAppointments.filter((app) =>
    ['aguardando', 'lavando', 'secando'].includes(app.status),
  )
  const finishedAppointments = filteredAppointments.filter((app) =>
    ['finalizado', 'cancelado'].includes(app.status),
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Filtrar por nome ou placa..."
            className="pl-8"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <NewAppointmentDialog />
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList>
          <TabsTrigger value="active">
            Ativos ({todoAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            Histórico ({finishedAppointments.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {todoAppointments.map((app) => (
              <AppointmentCard
                key={app.id}
                appointment={app}
                vehicle={vehicles.find((v) => v.id === app.vehicleId)}
                customer={customers.find((c) => c.id === app.customerId)}
                service={services.find((s) => s.id === app.serviceId)}
              />
            ))}
            {todoAppointments.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                Nenhum agendamento ativo encontrado.
              </div>
            )}
          </div>
        </TabsContent>
        <TabsContent value="history" className="mt-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {finishedAppointments.map((app) => (
              <AppointmentCard
                key={app.id}
                appointment={app}
                vehicle={vehicles.find((v) => v.id === app.vehicleId)}
                customer={customers.find((c) => c.id === app.customerId)}
                service={services.find((s) => s.id === app.serviceId)}
              />
            ))}
            {finishedAppointments.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                Nenhum histórico encontrado.
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
