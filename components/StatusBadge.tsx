import { STATUS_LABEL } from '@/lib/format'
import type { RentalStatus } from '@/types/database'

const COLORS: Record<RentalStatus, string> = {
  reserved: 'bg-blue-100 text-blue-800', in_progress: 'bg-green-100 text-green-800',
  completed: 'bg-gray-200 text-gray-800', cancelled: 'bg-red-100 text-red-800',
}

export default function StatusBadge({ status }: { status: RentalStatus }) {
  return <span className={`rounded px-2 py-0.5 text-xs ${COLORS[status]}`}>{STATUS_LABEL[status]}</span>
}
