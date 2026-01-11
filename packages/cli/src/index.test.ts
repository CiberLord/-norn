import { describe, expect, it } from 'vitest'
import { greet, run, VERSION } from './index'

describe('cli', () => {
  it('should re-export from core', () => {
    expect(VERSION).toBe('0.0.1')
    expect(greet('Test')).toBe('Hello, Test!')
  })

  it('should have run function', () => {
    expect(typeof run).toBe('function')
  })
})
