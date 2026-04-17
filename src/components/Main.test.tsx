import { describe, it, expect } from 'vitest'
import { Main } from './Main'

describe('Main Component', () => {
  it('should be defined', () => {
    expect(Main).toBeDefined()
  })

  it('should be a function', () => {
    expect(typeof Main).toBe('function')
  })

  it('should be named Main', () => {
    expect(Main.name).toBe('Main')
  })

  it('should accept children props', () => {
    expect(Main.length).toBeGreaterThanOrEqual(1)
  })

  it('should be a valid component function', () => {
    expect(typeof Main).toBe('function')
    expect(Main.prototype).toBeDefined()
  })
})
