export type RentalStatus = 'reserved' | 'in_progress' | 'completed' | 'cancelled'

export interface AvailableVehicle {
  id: string; category_id: string; category_name: string; brand: string; model: string
  year: number; color: string | null; transmission: string; fuel: string
  seats: number; daily_rate: number; image_path: string | null
}

export interface RentalRow {
  id: string; status: RentalStatus; pickup_at: string; return_at: string; total_amount: number
  vehicles: { brand: string; model: string; plate: string } | null
  customers?: { full_name: string; email: string } | null
}
