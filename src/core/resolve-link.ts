import path from 'node:path'

/**
 * Resolves a link target to an absolute path.
 * Handles @/ and @ aliases (relative to rootDir) and regular relative paths.
 */
export function resolveLinkTarget(linkTarget: string, currentDir: string, rootDir: string): string {
  if (linkTarget.startsWith('@/')) {
    return path.resolve(rootDir, linkTarget.slice(2))
  }
  else if (linkTarget.startsWith('@')) {
    return path.resolve(rootDir, linkTarget.slice(1))
  }
  else {
    return path.resolve(currentDir, linkTarget)
  }
}
