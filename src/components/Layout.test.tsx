import { describe, it, expect } from 'vitest'
import { Layout } from './Layout'

describe('Layout Component', () => {
  it('should be defined', () => {
    expect(Layout).toBeDefined()
  })

  it('should be a function', () => {
    expect(typeof Layout).toBe('function')
  })

  it('should be named Layout', () => {
    expect(Layout.name).toBe('Layout')
  })

  it('should accept title and children props', () => {
    expect(Layout.length).toBeGreaterThanOrEqual(1)
  })

  it('should be a valid component function', () => {
    expect(typeof Layout).toBe('function')
    expect(Layout.prototype).toBeDefined()
  })
})
