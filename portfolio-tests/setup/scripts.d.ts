declare module "*node-version.mjs" {
  export function isSupportedNodeVersion(version: string): boolean
  export function assertSupportedNodeVersion(version?: string): void
}
