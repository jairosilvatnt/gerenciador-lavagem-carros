import { KPICards } from '@/components/dashboard/KPICards'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { ActiveQueue } from '@/components/dashboard/ActiveQueue'
import { NewAppointmentDialog } from '@/components/agendamentos/NewAppointmentDialog'

const Index = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Visão Geral</h2>
        <NewAppointmentDialog />
      </div>

      <KPICards />

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <ActiveQueue />
        <RevenueChart />
      </div>
    </div>
  )
}

export default Index
