import type { Server } from "node:http"
import { WebSocket, WebSocketServer } from "ws"

type Role = "host" | "guest"

type ClientMessage =
  | { type: "join"; role: Role; roomId: string }
  | { type: "offer"; sdp: RTCSessionDescriptionInit }
  | { type: "answer"; sdp: RTCSessionDescriptionInit }

type ServerMessage =
  | { type: "joined"; roomId: string; role: Role }
  | { type: "offer"; sdp: RTCSessionDescriptionInit }
  | { type: "answer"; sdp: RTCSessionDescriptionInit }
  | { type: "error"; message: string }

type Room = {
  host?: WebSocket
  guest?: WebSocket
  offer?: RTCSessionDescriptionInit
  answer?: RTCSessionDescriptionInit
}

const rooms = new Map<string, Room>()

function send(ws: WebSocket, message: ServerMessage): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message))
  }
}

function getRoom(roomId: string): Room {
  let room = rooms.get(roomId)
  if (!room) {
    room = {}
    rooms.set(roomId, room)
  }
  return room
}

function cleanupRoom(roomId: string): void {
  const room = rooms.get(roomId)
  if (!room) return
  if (room.host?.readyState !== WebSocket.OPEN) room.host = undefined
  if (room.guest?.readyState !== WebSocket.OPEN) room.guest = undefined
  if (!room.host && !room.guest && !room.offer && !room.answer) {
    rooms.delete(roomId)
  }
}

export function attachSignaling(server: Server): void {
  const wss = new WebSocketServer({ server, path: "/signaling" })

  wss.on("connection", (ws) => {
    let roomId: string | null = null
    let role: Role | null = null

    ws.on("message", (raw) => {
      let message: ClientMessage
      try {
        message = JSON.parse(String(raw)) as ClientMessage
      } catch {
        send(ws, { type: "error", message: "Invalid message" })
        return
      }

      if (message.type === "join") {
        if (!message.roomId || !message.role) {
          send(ws, { type: "error", message: "Missing room or role" })
          return
        }

        roomId = message.roomId
        role = message.role
        const room = getRoom(roomId)

        if (role === "host") {
          if (room.host?.readyState === WebSocket.OPEN) {
            send(ws, { type: "error", message: "Room already has a host" })
            return
          }
          room.host = ws
        } else {
          if (room.guest?.readyState === WebSocket.OPEN) {
            send(ws, { type: "error", message: "Room already has a guest" })
            return
          }
          room.guest = ws
        }

        send(ws, { type: "joined", roomId, role })

        if (role === "guest" && room.offer) {
          send(ws, { type: "offer", sdp: room.offer })
        }
        if (role === "host" && room.answer) {
          send(ws, { type: "answer", sdp: room.answer })
        }
        return
      }

      if (!roomId || !role) {
        send(ws, { type: "error", message: "Join a room first" })
        return
      }

      const room = getRoom(roomId)

      if (message.type === "offer" && role === "host") {
        room.offer = message.sdp
        if (room.guest?.readyState === WebSocket.OPEN) {
          send(room.guest, { type: "offer", sdp: message.sdp })
        }
        return
      }

      if (message.type === "answer" && role === "guest") {
        room.answer = message.sdp
        if (room.host?.readyState === WebSocket.OPEN) {
          send(room.host, { type: "answer", sdp: message.sdp })
        }
        return
      }

      send(ws, { type: "error", message: "Unexpected message" })
    })

    ws.on("close", () => {
      if (!roomId) return
      const room = rooms.get(roomId)
      if (!room) return
      if (room.host === ws) room.host = undefined
      if (room.guest === ws) room.guest = undefined
      cleanupRoom(roomId)
    })
  })
}
