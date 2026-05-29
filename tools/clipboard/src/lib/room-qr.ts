const ROOM_PREFIX = "cb1-room:"

export function createRoomId(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12)
}

export function encodeRoomQr(roomId: string): string {
  return `${ROOM_PREFIX}${roomId}`
}

export function parseRoomQr(text: string): string | null {
  if (!text.startsWith(ROOM_PREFIX)) return null
  const roomId = text.slice(ROOM_PREFIX.length).trim()
  return roomId.length >= 6 ? roomId : null
}

export function isRoomQr(text: string): boolean {
  return parseRoomQr(text) !== null
}
