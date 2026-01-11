import { describe, expect, it } from 'vitest'
import { greet, VERSION } from './index.js'

describe('core', () => {
  it('should have a version', () => {
    expect(VERSION).toBe('0.0.1')
  })

  it('should greet with name', () => {
    expect(greet('World')).toBe('Hello, World!')
    expect(greet('User')).toBe('Hello, User!')
  })
})
