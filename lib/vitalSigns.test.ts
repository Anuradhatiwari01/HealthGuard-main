import { describe, expect, it } from 'vitest'
import { validateReading } from './vitalSigns'

describe('validateReading', () => {
  it.each([
    ['blood_pressure', 170, 115],
    ['blood_pressure', 118, 76],
    ['heart_rate', 72, undefined],
    ['weight', 68.5, undefined],
    ['temperature', 36.8, undefined],
    ['blood_sugar', 95, undefined],
    ['oxygen_saturation', 98, undefined],
  ] as const)('accepts a possible %s reading (%s, %s)', (type, value, diastolic) => {
    expect(validateReading(type, value, diastolic)).toBeNull()
  })

  // Each limit is inclusive: the limit itself passes, one step past it fails.
  it.each([
    ['heart_rate', 20, 300, 1],
    ['weight', 25, 350, 0.1],
    ['temperature', 25, 45, 0.1],
    ['blood_sugar', 10, 1000, 1],
    ['oxygen_saturation', 30, 100, 1],
  ] as const)('limits %s to %s-%s', (type, min, max, step) => {
    expect(validateReading(type, min)).toBeNull()
    expect(validateReading(type, max)).toBeNull()
    expect(validateReading(type, min - step)).not.toBeNull()
    expect(validateReading(type, max + step)).not.toBeNull()
  })

  it('limits systolic to 40-300 and diastolic to 20-200', () => {
    expect(validateReading('blood_pressure', 40, 20)).toBeNull()
    expect(validateReading('blood_pressure', 300, 200)).toBeNull()
    expect(validateReading('blood_pressure', 39, 20)).not.toBeNull()
    expect(validateReading('blood_pressure', 301, 200)).not.toBeNull()
    expect(validateReading('blood_pressure', 40, 19)).not.toBeNull()
    expect(validateReading('blood_pressure', 300, 201)).not.toBeNull()
  })

  it('needs both blood pressure values, with systolic above diastolic', () => {
    expect(validateReading('blood_pressure', 120)).not.toBeNull()
    expect(validateReading('blood_pressure', 80, 120)).not.toBeNull()
    expect(validateReading('blood_pressure', 100, 100)).not.toBeNull()
  })

  it.each([NaN, Infinity, -1, 0])('rejects %s', (value) => {
    expect(validateReading('heart_rate', value)).not.toBeNull()
  })

  it('rejects a temperature typed in °F', () => {
    expect(validateReading('temperature', 98.6)).not.toBeNull()
  })
})
