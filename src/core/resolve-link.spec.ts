import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { resolveLinkTarget } from './resolve-link'

describe('resolveLinkTarget', () => {
  const rootDir = '/vault'
  const currentDir = '/vault/subdir'

  it('should resolve @/ aliases relative to rootDir', () => {
    const result = resolveLinkTarget('@/guide', currentDir, rootDir)
    expect(result).toBe(path.resolve(rootDir, 'guide'))
  })

  it('should resolve @ aliases relative to rootDir', () => {
    const result = resolveLinkTarget('@contact', currentDir, rootDir)
    expect(result).toBe(path.resolve(rootDir, 'contact'))
  })

  it('should resolve regular paths relative to currentDir', () => {
    const result = resolveLinkTarget('about.md', currentDir, rootDir)
    expect(result).toBe(path.resolve(currentDir, 'about.md'))
  })

  it('should resolve relative paths with ./ prefix', () => {
    const result = resolveLinkTarget('./about.md', currentDir, rootDir)
    expect(result).toBe(path.resolve(currentDir, './about.md'))
  })

  it('should resolve parent directory paths', () => {
    const result = resolveLinkTarget('../other.md', currentDir, rootDir)
    expect(result).toBe(path.resolve(currentDir, '../other.md'))
  })
})
