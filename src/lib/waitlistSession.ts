/**
 * Waitlist state that must survive client-side navigation.
 *
 * Hero unmounts whenever the user leaves the home page. Keeping the
 * Turnstile token and the "joined" flag in component state meant both were
 * lost on return, which forced a fresh Turnstile render (Cloudflare then
 * escalates to an interactive challenge) and reset the waitlist UI.
 * This module lives for the lifetime of the page, so the values persist
 * across route changes but not across reloads.
 */

// Turnstile tokens are valid for 300 seconds.
const TOKEN_TTL_MS = 300_000

let token = ''
let tokenIssuedAt = 0
let joined = false

export function getValidToken(): string {
  if (!token) return ''
  if (Date.now() - tokenIssuedAt >= TOKEN_TTL_MS) {
    token = ''
    return ''
  }
  return token
}

export function storeToken(value: string): void {
  token = value
  tokenIssuedAt = value ? Date.now() : 0
}

export function hasJoined(): boolean {
  return joined
}

export function markJoined(): void {
  joined = true
}
