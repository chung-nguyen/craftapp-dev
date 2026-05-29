const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
]

export type ConnectionCallbacks = {
  onConnectionState?: (state: RTCPeerConnectionState) => void
  onDataChannel?: (channel: RTCDataChannel) => void
  onMessage?: (text: string) => void
}

export function waitForIceGathering(pc: RTCPeerConnection): Promise<void> {
  if (pc.iceGatheringState === "complete") {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    const check = () => {
      if (pc.iceGatheringState === "complete") {
        pc.removeEventListener("icegatheringstatechange", check)
        resolve()
      }
    }
    pc.addEventListener("icegatheringstatechange", check)
    setTimeout(resolve, 12_000)
  })
}

function attachDataChannel(
  channel: RTCDataChannel,
  callbacks: ConnectionCallbacks,
): void {
  channel.binaryType = "arraybuffer"
  channel.onmessage = (event) => {
    if (typeof event.data === "string") {
      callbacks.onMessage?.(event.data)
    }
  }
}

function wirePeerConnection(
  pc: RTCPeerConnection,
  callbacks: ConnectionCallbacks,
): void {
  pc.onconnectionstatechange = () => {
    callbacks.onConnectionState?.(pc.connectionState)
  }
  pc.ondatachannel = (event) => {
    attachDataChannel(event.channel, callbacks)
    callbacks.onDataChannel?.(event.channel)
  }
}

export function createPeerConnection(
  callbacks: ConnectionCallbacks,
): RTCPeerConnection {
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS })
  wirePeerConnection(pc, callbacks)
  return pc
}

export async function createHostOffer(
  callbacks: ConnectionCallbacks,
): Promise<{
  pc: RTCPeerConnection
  channel: RTCDataChannel
  description: RTCSessionDescriptionInit
}> {
  const pc = createPeerConnection(callbacks)
  const channel = pc.createDataChannel("clipboard", { ordered: true })
  attachDataChannel(channel, callbacks)
  callbacks.onDataChannel?.(channel)

  const offer = await pc.createOffer()
  await pc.setLocalDescription(offer)
  await waitForIceGathering(pc)

  const description = pc.localDescription?.toJSON()
  if (!description) {
    throw new Error("Failed to create WebRTC offer")
  }
  return { pc, channel, description }
}

export async function createGuestAnswer(
  offer: RTCSessionDescriptionInit,
  callbacks: ConnectionCallbacks,
): Promise<{
  pc: RTCPeerConnection
  description: RTCSessionDescriptionInit
}> {
  const pc = createPeerConnection(callbacks)
  await pc.setRemoteDescription(offer)
  const answer = await pc.createAnswer()
  await pc.setLocalDescription(answer)
  await waitForIceGathering(pc)

  const description = pc.localDescription?.toJSON()
  if (!description) {
    throw new Error("Failed to create WebRTC answer")
  }
  return { pc, description }
}

export async function applyRemoteAnswer(
  pc: RTCPeerConnection,
  answer: RTCSessionDescriptionInit,
): Promise<void> {
  await pc.setRemoteDescription(answer)
}

export function sendClipboardText(channel: RTCDataChannel, text: string): void {
  if (channel.readyState !== "open") {
    throw new Error("Connection is not open yet")
  }
  channel.send(text)
}
