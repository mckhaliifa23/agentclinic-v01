import { describe, it, expect } from 'vitest'
import { Header } from './Header'

describe('Header Component', () => {
  it('should be defined', () => {
    expect(Header).toBeDefined()
  })

  it('should be a function', () => {
    expect(typeof Header).toBe('function')
  })

  it('should be named Header', () => {
    expect(Header.name).toBe('Header')
  })

  it('should have expected length (no props)', () => {
    expect(Header.length).toBe(0)
  })

  it('should be a valid component function', () => {
    expect(typeof Header).toBe('function')
    expect(Header.prototype).toBeDefined()
  })
})
