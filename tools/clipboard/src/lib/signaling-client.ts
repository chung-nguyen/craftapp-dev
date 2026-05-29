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

export function getSignalingWebSocketUrl(): string {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:"
  return `${protocol}//${window.location.host}/signaling`
}

export class SignalingClient {
  private ws: WebSocket | null = null
  private offerResolve: ((sdp: RTCSessionDescriptionInit) => void) | null = null
  private answerResolve: ((sdp: RTCSessionDescriptionInit) => void) | null = null
  private offerReject: ((error: Error) => void) | null = null
  private answerReject: ((error: Error) => void) | null = null
  private readonly roomId: string
  private readonly role: Role

  constructor(roomId: string, role: Role) {
    this.roomId = roomId
    this.role = role
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(getSignalingWebSocketUrl())
      this.ws = ws

      const timeout = window.setTimeout(() => {
        reject(new Error("Signaling connection timed out"))
        ws.close()
      }, 15_000)

      ws.onopen = () => {
        ws.send(JSON.stringify({ type: "join", role: this.role, roomId: this.roomId }))
      }

      ws.onmessage = (event) => {
        let message: ServerMessage
        try {
          message = JSON.parse(String(event.data)) as ServerMessage
        } catch {
          return
        }

        if (message.type === "joined") {
          window.clearTimeout(timeout)
          resolve()
          return
        }

        if (message.type === "error") {
          window.clearTimeout(timeout)
          reject(new Error(message.message))
          return
        }

        if (message.type === "offer" && this.offerResolve) {
          this.offerResolve(message.sdp)
          this.offerResolve = null
          return
        }

        if (message.type === "answer" && this.answerResolve) {
          this.answerResolve(message.sdp)
          this.answerResolve = null
        }
      }

      ws.onerror = () => {
        window.clearTimeout(timeout)
        reject(new Error("Could not connect to signaling server"))
      }

      ws.onclose = () => {
        this.offerReject?.(new Error("Signaling connection closed"))
        this.answerReject?.(new Error("Signaling connection closed"))
      }
    })
  }

  sendOffer(sdp: RTCSessionDescriptionInit): void {
    this.send({ type: "offer", sdp })
  }

  sendAnswer(sdp: RTCSessionDescriptionInit): void {
    this.send({ type: "answer", sdp })
  }

  waitForOffer(): Promise<RTCSessionDescriptionInit> {
    return new Promise((resolve, reject) => {
      this.offerResolve = resolve
      this.offerReject = reject
    })
  }

  waitForAnswer(): Promise<RTCSessionDescriptionInit> {
    return new Promise((resolve, reject) => {
      this.answerResolve = resolve
      this.answerReject = reject
    })
  }

  close(): void {
    this.ws?.close()
    this.ws = null
  }

  private send(message: ClientMessage): void {
    if (this.ws?.readyState !== WebSocket.OPEN) {
      throw new Error("Signaling is not connected")
    }
    this.ws.send(JSON.stringify(message))
  }
}
