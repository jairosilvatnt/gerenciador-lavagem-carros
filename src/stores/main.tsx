import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import {
  Customer,
  Vehicle,
  Service,
  Appointment,
  StoreState,
  AppointmentStatus,
} from '@/types/index'
import { addMinutes } from 'date-fns'

// Initial Mock Data
const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'João Silva',
    phone: '(11) 99999-9999',
    email: 'joao@example.com',
    loyaltyPoints: 50,
    totalSpent: 450,
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    phone: '(11) 98888-8888',
    email: 'maria@example.com',
    loyaltyPoints: 120,
    totalSpent: 1200,
  },
  {
    id: '3',
    name: 'Carlos Pereira',
    phone: '(21) 97777-7777',
    loyaltyPoints: 10,
    totalSpent: 80,
  },
]

const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: '1',
    plate: 'ABC-1234',
    model: 'Honda Civic',
    color: 'Prata',
    category: 'medium',
    ownerId: '1',
  },
  {
    id: '2',
    plate: 'XYZ-9876',
    model: 'Jeep Compass',
    color: 'Preto',
    category: 'suv',
    ownerId: '2',
  },
  {
    id: '3',
    plate: 'DEF-5678',
    model: 'Fiat Mobi',
    color: 'Branco',
    category: 'small',
    ownerId: '3',
  },
]

const INITIAL_SERVICES: Service[] = [
  {
    id: '1',
    name: 'Lavagem Simples',
    description: 'Lavagem externa e aspiração interna.',
    durationMinutes: 45,
    price: { small: 40, medium: 50, large: 60, suv: 70, motorcycle: 30 },
  },
  {
    id: '2',
    name: 'Lavagem Completa',
    description: 'Lavagem detalhada com cera.',
    durationMinutes: 90,
    price: { small: 80, medium: 100, large: 120, suv: 140, motorcycle: 60 },
  },
  {
    id: '3',
    name: 'Polimento',
    description: 'Polimento técnico da pintura.',
    durationMinutes: 240,
    price: { small: 300, medium: 350, large: 400, suv: 500, motorcycle: 200 },
  },
  {
    id: '4',
    name: 'Higienização Interna',
    description: 'Limpeza profunda de estofados.',
    durationMinutes: 120,
    price: { small: 150, medium: 180, large: 200, suv: 250, motorcycle: 100 },
  },
]

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    customerId: '1',
    vehicleId: '1',
    serviceId: '1',
    date: new Date().toISOString(),
    status: 'lavando',
    price: 50,
    estimatedFinishTime: addMinutes(new Date(), 45).toISOString(),
  },
  {
    id: '2',
    customerId: '2',
    vehicleId: '2',
    serviceId: '2',
    date: new Date(Date.now() + 3600000).toISOString(),
    status: 'aguardando',
    price: 140,
    estimatedFinishTime: addMinutes(
      new Date(Date.now() + 3600000),
      90,
    ).toISOString(),
  },
  {
    id: '3',
    customerId: '3',
    vehicleId: '3',
    serviceId: '1',
    date: new Date(Date.now() - 7200000).toISOString(),
    status: 'finalizado',
    price: 40,
    estimatedFinishTime: addMinutes(
      new Date(Date.now() - 7200000),
      45,
    ).toISOString(),
  },
]

interface MainContextType extends StoreState {
  addCustomer: (
    customer: Omit<Customer, 'id' | 'loyaltyPoints' | 'totalSpent'>,
  ) => string
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => string
  addService: (service: Omit<Service, 'id'>) => string
  addAppointment: (
    appointment: Omit<Appointment, 'id' | 'price' | 'estimatedFinishTime'>,
  ) => void
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void
}

const MainContext = createContext<MainContextType | null>(null)

export const MainProvider = ({ children }: { children: ReactNode }) => {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS)
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES)
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES)
  const [appointments, setAppointments] =
    useState<Appointment[]>(INITIAL_APPOINTMENTS)

  // Helper to generate IDs
  const generateId = () => Math.random().toString(36).substr(2, 9)

  const addCustomer = (
    customerData: Omit<Customer, 'id' | 'loyaltyPoints' | 'totalSpent'>,
  ) => {
    const newCustomer: Customer = {
      ...customerData,
      id: generateId(),
      loyaltyPoints: 0,
      totalSpent: 0,
    }
    setCustomers((prev) => [...prev, newCustomer])
    return newCustomer.id
  }

  const addVehicle = (vehicleData: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: generateId(),
    }
    setVehicles((prev) => [...prev, newVehicle])
    return newVehicle.id
  }

  const addService = (serviceData: Omit<Service, 'id'>) => {
    const newService: Service = {
      ...serviceData,
      id: generateId(),
    }
    setServices((prev) => [...prev, newService])
    return newService.id
  }

  const addAppointment = (
    appointmentData: Omit<Appointment, 'id' | 'price' | 'estimatedFinishTime'>,
  ) => {
    const service = services.find((s) => s.id === appointmentData.serviceId)
    const vehicle = vehicles.find((v) => v.id === appointmentData.vehicleId)

    if (!service || !vehicle) return

    const price = service.price[vehicle.category]
    const estimatedFinishTime = addMinutes(
      new Date(appointmentData.date),
      service.durationMinutes,
    ).toISOString()

    const newAppointment: Appointment = {
      ...appointmentData,
      id: generateId(),
      price,
      estimatedFinishTime,
    }
    setAppointments((prev) => [...prev, newAppointment])
  }

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app)),
    )
  }

  return (
    <MainContext.Provider
      value={{
        customers,
        vehicles,
        services,
        appointments,
        addCustomer,
        addVehicle,
        addService,
        addAppointment,
        updateAppointmentStatus,
      }}
    >
      {children}
    </MainContext.Provider>
  )
}

export const useMainStore = () => {
  const context = useContext(MainContext)
  if (!context) {
    throw new Error('useMainStore must be used within a MainProvider')
  }
  return context
}

export default useMainStore
