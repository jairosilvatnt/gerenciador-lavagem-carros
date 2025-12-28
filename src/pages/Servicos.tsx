import useMainStore from '@/stores/main'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, Tag } from 'lucide-react'

export default function Servicos() {
  const { services } = useMainStore()

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Catálogo de Serviços
          </h2>
          <p className="text-muted-foreground">
            Gerencie os preços e tipos de lavagem.
          </p>
        </div>
        <Button>Adicionar Serviço</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card
            key={service.id}
            className="flex flex-col hover:scale-[1.02] transition-transform duration-200"
          >
            <CardHeader>
              <CardTitle>{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Duração estimada: {service.durationMinutes} min</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Tabela de Preços:</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span>Pequeno</span>
                    <span className="font-bold">R$ {service.price.small}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span>Médio</span>
                    <span className="font-bold">R$ {service.price.medium}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span>Grande</span>
                    <span className="font-bold">R$ {service.price.large}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span>SUV</span>
                    <span className="font-bold">R$ {service.price.suv}</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-4 border-t flex justify-end gap-2">
              <Button variant="outline" size="sm">
                Editar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
