import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import useMainStore from '@/stores/main'
import { Plus } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export function NewAppointmentDialog() {
  const { customers, vehicles, services, addAppointment } = useMainStore()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)

  const [selectedCustomerId, setSelectedCustomerId] = useState('')
  const [selectedVehicleId, setSelectedVehicleId] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const customerVehicles = vehicles.filter(
    (v) => v.ownerId === selectedCustomerId,
  )

  const handleSubmit = () => {
    if (
      !selectedCustomerId ||
      !selectedVehicleId ||
      !selectedServiceId ||
      !date ||
      !time
    ) {
      toast({
        title: 'Erro',
        description: 'Preencha todos os campos.',
        variant: 'destructive',
      })
      return
    }

    const dateTime = new Date(`${date}T${time}`)

    addAppointment({
      customerId: selectedCustomerId,
      vehicleId: selectedVehicleId,
      serviceId: selectedServiceId,
      date: dateTime.toISOString(),
      status: 'aguardando',
      notes: '',
    })

    toast({
      title: 'Sucesso',
      description: 'Agendamento criado com sucesso.',
    })

    setOpen(false)
    resetForm()
  }

  const resetForm = () => {
    setStep(1)
    setSelectedCustomerId('')
    setSelectedVehicleId('')
    setSelectedServiceId('')
    setDate('')
    setTime('')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Novo Atendimento</span>
          <span className="sm:hidden">Novo</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Novo Agendamento</DialogTitle>
          <DialogDescription>
            Preencha os dados para iniciar um novo atendimento.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Cliente</Label>
            <Select
              onValueChange={setSelectedCustomerId}
              value={selectedCustomerId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o cliente" />
              </SelectTrigger>
              <SelectContent>
                {customers.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Veículo</Label>
            <Select
              onValueChange={setSelectedVehicleId}
              value={selectedVehicleId}
              disabled={!selectedCustomerId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o veículo" />
              </SelectTrigger>
              <SelectContent>
                {customerVehicles.map((v) => (
                  <SelectItem key={v.id} value={v.id}>
                    {v.model} - {v.plate}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Serviço</Label>
            <Select
              onValueChange={setSelectedServiceId}
              value={selectedServiceId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o serviço" />
              </SelectTrigger>
              <SelectContent>
                {services.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Data</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>Hora</Label>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit} className="w-full">
            Confirmar Agendamento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
