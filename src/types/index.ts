export type VehicleCategory =
  | 'small'
  | 'medium'
  | 'large'
  | 'suv'
  | 'motorcycle'

export interface Vehicle {
  id: string
  plate: string
  model: string
  color: string
  category: VehicleCategory
  ownerId: string
}

export interface Customer {
  id: string
  name: string
  phone: string
  email?: string
  loyaltyPoints: number
  totalSpent: number
}

export interface Service {
  id: string
  name: string
  description: string
  price: Record<VehicleCategory, number>
  durationMinutes: number // Estimated duration
}

export type AppointmentStatus =
  | 'aguardando'
  | 'lavando'
  | 'secando'
  | 'finalizado'
  | 'cancelado'

export interface Appointment {
  id: string
  customerId: string
  vehicleId: string
  serviceId: string
  date: string // ISO string
  status: AppointmentStatus
  notes?: string
  price: number
  estimatedFinishTime: string // ISO string
}

export interface StoreState {
  customers: Customer[]
  vehicles: Vehicle[]
  services: Service[]
  appointments: Appointment[]
}

export interface StoreActions {
  addCustomer: (
    customer: Omit<Customer, 'id' | 'loyaltyPoints' | 'totalSpent'>,
  ) => string
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => string
  addService: (service: Omit<Service, 'id'>) => string
  addAppointment: (
    appointment: Omit<Appointment, 'id' | 'price' | 'estimatedFinishTime'>,
  ) => void
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void
  getCustomers: () => Customer[]
  getVehiclesByCustomerId: (customerId: string) => Vehicle[]
  getServices: () => Service[]
  getAppointments: () => Appointment[]
}
