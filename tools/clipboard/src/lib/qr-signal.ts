import { gunzipSync, gzipSync } from "fflate"

const PREFIX = "cb1:"
const CHUNK_SIZE = 900

export type SignalPacket = {
  v: 1
  id: string
  i: number
  n: number
  p: string
}

const chunkBuffers = new Map<string, Map<number, string>>()

function randomId(): string {
  return crypto.randomUUID().slice(0, 8)
}

function toBase64(bytes: Uint8Array): string {
  let binary = ""
  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary)
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export function isClipboardSignal(text: string): boolean {
  return text.startsWith(PREFIX)
}

export function parseSignalPacket(text: string): SignalPacket | null {
  if (!isClipboardSignal(text)) return null
  try {
    const packet = JSON.parse(text.slice(PREFIX.length)) as SignalPacket
    if (packet.v !== 1 || typeof packet.id !== "string") return null
    return packet
  } catch {
    return null
  }
}

export function encodeSessionDescription(
  description: RTCSessionDescriptionInit,
): { chunks: string[]; sessionId: string } {
  const json = JSON.stringify(description)
  const compressed = gzipSync(new TextEncoder().encode(json))
  const b64 = toBase64(compressed)
  const sessionId = randomId()
  const n = Math.max(1, Math.ceil(b64.length / CHUNK_SIZE))

  const chunks: string[] = []
  for (let i = 0; i < n; i++) {
    const packet: SignalPacket = {
      v: 1,
      id: sessionId,
      i,
      n,
      p: b64.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE),
    }
    chunks.push(PREFIX + JSON.stringify(packet))
  }
  return { chunks, sessionId }
}

export function ingestSignalChunk(
  text: string,
): RTCSessionDescriptionInit | null {
  const packet = parseSignalPacket(text)
  if (!packet) return null

  let buffer = chunkBuffers.get(packet.id)
  if (!buffer) {
    buffer = new Map()
    chunkBuffers.set(packet.id, buffer)
  }
  buffer.set(packet.i, packet.p)

  if (buffer.size < packet.n) return null

  for (let i = 0; i < packet.n; i++) {
    if (!buffer.has(i)) return null
  }

  const joined = Array.from({ length: packet.n }, (_, i) => buffer.get(i)!).join(
    "",
  )
  chunkBuffers.delete(packet.id)

  const decompressed = gunzipSync(fromBase64(joined))
  const json = new TextDecoder().decode(decompressed)
  return JSON.parse(json) as RTCSessionDescriptionInit
}

export function clearSignalBuffers(): void {
  chunkBuffers.clear()
}
