import { describe, it, expect } from 'vitest'
import { Home } from './Home'

describe('Home Component', () => {
  it('should be defined', () => {
    expect(Home).toBeDefined()
  })

  it('should be a function', () => {
    expect(typeof Home).toBe('function')
  })

  it('should be named Home', () => {
    expect(Home.name).toBe('Home')
  })

  it('should have expected length', () => {
    expect(Home.length).toBe(0)
  })

  it('should be a valid component function', () => {
    expect(typeof Home).toBe('function')
    expect(Home.prototype).toBeDefined()
  })
})
