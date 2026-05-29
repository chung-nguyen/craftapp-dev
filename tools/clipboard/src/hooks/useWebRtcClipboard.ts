import { useCallback, useEffect, useRef, useState } from "react"
import { encodeRoomQr, createRoomId, parseRoomQr } from "@/lib/room-qr"
import { SignalingClient } from "@/lib/signaling-client"
import {
  applyRemoteAnswer,
  createGuestAnswer,
  createHostOffer,
  sendClipboardText,
} from "@/lib/webrtc"

export type AppPhase =
  | "home"
  | "host-offer"
  | "guest-scan-offer"
  | "guest-waiting"
  | "connected"

export type Role = "host" | "guest"

export function useWebRtcClipboard() {
  const [phase, setPhase] = useState<AppPhase>("home")
  const [role, setRole] = useState<Role | null>(null)
  const [qrChunks, setQrChunks] = useState<string[]>([])
  const [connectionState, setConnectionState] =
    useState<RTCPeerConnectionState>("new")
  const [receivedText, setReceivedText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [roomId, setRoomId] = useState<string | null>(null)

  const pcRef = useRef<RTCPeerConnection | null>(null)
  const channelRef = useRef<RTCDataChannel | null>(null)
  const signalingRef = useRef<SignalingClient | null>(null)

  const callbacks = {
    onConnectionState: (state: RTCPeerConnectionState) => {
      setConnectionState(state)
      if (state === "connected") {
        setPhase("connected")
        setError(null)
        signalingRef.current?.close()
        signalingRef.current = null
      }
      if (state === "failed" || state === "disconnected") {
        setError("Connection lost. Pair again to continue.")
      }
    },
    onDataChannel: (channel: RTCDataChannel) => {
      channelRef.current = channel
    },
    onMessage: (text: string) => {
      setReceivedText(text)
    },
  }

  const reset = useCallback(() => {
    signalingRef.current?.close()
    signalingRef.current = null
    channelRef.current?.close()
    pcRef.current?.close()
    channelRef.current = null
    pcRef.current = null
    setPhase("home")
    setQrChunks([])
    setConnectionState("new")
    setReceivedText("")
    setError(null)
    setRoomId(null)
    setRole(null)
  }, [])

  useEffect(() => {
    return () => {
      signalingRef.current?.close()
      channelRef.current?.close()
      pcRef.current?.close()
    }
  }, [])

  const startAsHost = useCallback(async () => {
    try {
      setError(null)
      setRole("host")
      const id = createRoomId()
      setRoomId(id)

      const signaling = new SignalingClient(id, "host")
      signalingRef.current = signaling
      await signaling.connect()

      const { pc, description } = await createHostOffer(callbacks)
      pcRef.current = pc
      signaling.sendOffer(description)
      setQrChunks([encodeRoomQr(id)])
      setPhase("host-offer")

      const answer = await signaling.waitForAnswer()
      signaling.close()
      signalingRef.current = null
      if (pcRef.current) {
        await applyRemoteAnswer(pcRef.current, answer)
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start as host")
      signalingRef.current?.close()
      signalingRef.current = null
    }
  }, [])

  const startAsGuest = useCallback(() => {
    setError(null)
    setRole("guest")
    setPhase("guest-scan-offer")
  }, [])

  const handleRoomScan = useCallback((text: string) => {
    const id = parseRoomQr(text)
    if (!id) return

    void (async () => {
      try {
        setError(null)
        setRoomId(id)
        setPhase("guest-waiting")

        const signaling = new SignalingClient(id, "guest")
        signalingRef.current = signaling
        await signaling.connect()

        const offer = await signaling.waitForOffer()
        const { pc, description } = await createGuestAnswer(offer, callbacks)
        pcRef.current = pc
        signaling.sendAnswer(description)
        signaling.close()
        signalingRef.current = null
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not join room")
        signalingRef.current?.close()
        signalingRef.current = null
        setPhase("guest-scan-offer")
      }
    })()
  }, [])

  const sendText = useCallback((text: string) => {
    if (role !== "host") return
    const channel = channelRef.current
    if (!channel) {
      setError("Not connected")
      return
    }
    try {
      sendClipboardText(channel, text)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Send failed")
    }
  }, [role])

  const copyReceived = useCallback(async () => {
    if (!receivedText) return
    try {
      await navigator.clipboard.writeText(receivedText)
    } catch {
      setError("Could not copy to clipboard — copy manually from the box below.")
    }
  }, [receivedText])

  return {
    phase,
    role,
    qrChunks,
    roomId,
    connectionState,
    receivedText,
    error,
    startAsHost,
    startAsGuest,
    handleRoomScan,
    sendText,
    copyReceived,
    reset,
  }
}
