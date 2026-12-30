import { X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export interface ClientFilterValues {
  dateDebut: string
  dateFin: string
}

interface Props {
  values: ClientFilterValues
  onChange: (values: ClientFilterValues) => void
  onReset: () => void
}

export const defaultFilters: ClientFilterValues = {
  dateDebut: '',
  dateFin: '',
}

export default function ClientFilters({ values, onChange, onReset }: Props) {
  const hasActive = values.dateDebut !== '' || values.dateFin !== ''

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="grid grid-cols-[160px_160px_1fr] gap-4 items-end">

        {/* Date début */}
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-500">Dernier paiement — du</span>
          <Input
            type="date"
            value={values.dateDebut}
            onChange={e => onChange({ ...values, dateDebut: e.target.value })}
          />
        </div>

        {/* Date fin */}
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-500">au</span>
          <Input
            type="date"
            value={values.dateFin}
            onChange={e => onChange({ ...values, dateFin: e.target.value })}
          />
        </div>

        {/* Reset */}
        <div className="flex items-end">
          {hasActive && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-9 text-gray-400 hover:text-[#E8314A] gap-1"
            >
              <X size={14} />
              Réinitialiser
            </Button>
          )}
        </div>

      </div>
    </div>
  )
}