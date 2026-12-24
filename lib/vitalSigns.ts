export type VitalType =
  | 'blood_pressure'
  | 'heart_rate'
  | 'weight'
  | 'temperature'
  | 'blood_sugar'
  | 'oxygen_saturation'

// Wide limits that only catch typos and wrong units (e.g. °F). They are not health thresholds.
const POSSIBLE: Record<VitalType, { min: number; max: number }> = {
  blood_pressure: { min: 40, max: 300 }, // systolic
  heart_rate: { min: 20, max: 300 },
  weight: { min: 25, max: 350 },
  temperature: { min: 25, max: 45 },
  blood_sugar: { min: 10, max: 1000 },
  oxygen_saturation: { min: 30, max: 100 },
}
const POSSIBLE_DIASTOLIC = { min: 20, max: 200 }

/** Returns an error message for an impossible reading, or null if it can be saved. */
export function validateReading(type: VitalType, value: number, diastolic?: number): string | null {
  const { min, max } = POSSIBLE[type]
  // Written as !(in range) so NaN is rejected too.
  if (!(value >= min && value <= max)) return `Enter a value between ${min} and ${max}.`

  if (type === 'blood_pressure') {
    const { min: low, max: high } = POSSIBLE_DIASTOLIC
    if (diastolic === undefined || !(diastolic >= low && diastolic <= high)) {
      return `Enter a diastolic value between ${low} and ${high}.`
    }
    if (diastolic >= value) return 'Systolic must be higher than diastolic.'
  }
  return null
}
