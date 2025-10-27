export class SimpleEncryption {
  private static encoder = new TextEncoder()
  private static decoder = new TextDecoder()

  static async hash(text: string): Promise<string> {
    const msgUint8 = this.encoder.encode(text)
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  }

  static obfuscate(data: string): string {
    const base64 = btoa(unescape(encodeURIComponent(data)))
    return base64.split('').reverse().join('')
  }

  static deobfuscate(obfuscated: string): string {
    const reversed = obfuscated.split('').reverse().join('')
    return decodeURIComponent(escape(atob(reversed)))
  }

  static async generateKey(): Promise<string> {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
  }
}

export function maskSensitiveData(text: string, visibleChars: number = 4): string {
  if (text.length <= visibleChars * 2) {
    return '*'.repeat(text.length)
  }
  const start = text.slice(0, visibleChars)
  const end = text.slice(-visibleChars)
  const middle = '*'.repeat(Math.max(3, text.length - visibleChars * 2))
  return `${start}${middle}${end}`
}
