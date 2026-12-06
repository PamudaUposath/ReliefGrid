import { describe, it, expect } from 'vitest'
import {
  formatNumber,
  calculatePercentage,
  haversineDistance,
  generateRef,
  truncate,
  sanitiseInput,
  clamp,
} from '@/lib/utils'

describe('formatNumber', () => {
  it('formats numbers below 1000 as-is', () => {
    expect(formatNumber(999)).toBe('999')
    expect(formatNumber(0)).toBe('0')
  })

  it('formats thousands with K suffix', () => {
    expect(formatNumber(1500)).toBe('1.5K')
    expect(formatNumber(10000)).toBe('10.0K')
  })

  it('formats millions with M suffix', () => {
    expect(formatNumber(1500000)).toBe('1.5M')
  })
})

describe('calculatePercentage', () => {
  it('returns 0 for zero total', () => {
    expect(calculatePercentage(50, 0)).toBe(0)
  })

  it('calculates correct percentage', () => {
    expect(calculatePercentage(50, 100)).toBe(50)
    expect(calculatePercentage(1, 3)).toBe(33)
  })

  it('rounds to nearest integer', () => {
    expect(calculatePercentage(1, 3)).toBe(33)
    expect(calculatePercentage(2, 3)).toBe(67)
  })
})

describe('haversineDistance', () => {
  it('returns 0 for same coordinates', () => {
    expect(haversineDistance(6.9271, 79.8612, 6.9271, 79.8612)).toBe(0)
  })

  it('calculates approximate distance between Colombo and Kandy', () => {
    // Real distance ~100km
    const dist = haversineDistance(6.9271, 79.8612, 7.2906, 80.6337)
    expect(dist).toBeGreaterThan(80)
    expect(dist).toBeLessThan(120)
  })
})

describe('generateRef', () => {
  it('generates a reference starting with RG', () => {
    const ref = generateRef()
    expect(ref).toMatch(/^RG\d{2}-[A-Z0-9]+$/)
  })

  it('generates unique references', () => {
    const refs = new Set(Array.from({ length: 100 }, generateRef))
    expect(refs.size).toBe(100)
  })
})

describe('truncate', () => {
  it('does not truncate short strings', () => {
    expect(truncate('hello', 10)).toBe('hello')
  })

  it('truncates long strings with ellipsis', () => {
    expect(truncate('hello world foo bar baz', 10)).toBe('hello w...')
  })
})

describe('sanitiseInput', () => {
  it('removes script injection attempts', () => {
    const input = '<script>alert("xss")</script>'
    expect(sanitiseInput(input)).not.toContain('<script>')
    expect(sanitiseInput(input)).not.toContain('</script>')
  })

  it('removes javascript: protocol', () => {
    const input = 'javascript:alert(1)'
    expect(sanitiseInput(input).toLowerCase()).not.toContain('javascript:')
  })

  it('removes inline event handlers', () => {
    const input = 'onclick=doSomething()'
    expect(sanitiseInput(input).toLowerCase()).not.toContain('onclick=')
  })

  it('preserves normal text', () => {
    const input = 'Hello, World!'
    expect(sanitiseInput(input)).toBe('Hello, World!')
  })
})

describe('clamp', () => {
  it('clamps below minimum', () => {
    expect(clamp(-10, 0, 100)).toBe(0)
  })

  it('clamps above maximum', () => {
    expect(clamp(150, 0, 100)).toBe(100)
  })

  it('returns value within range unchanged', () => {
    expect(clamp(50, 0, 100)).toBe(50)
  })
})
