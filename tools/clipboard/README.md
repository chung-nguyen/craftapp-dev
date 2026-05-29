# Clipboard Share

Peer-to-peer clipboard for sharing text between devices. Uses **WebRTC DataChannels** for sync and a **one-scan QR** flow for pairing.

## How pairing works

1. **Host** starts a room and shows a small QR code (room ID only).
2. **Guest** scans it once with their camera.
3. A **local WebSocket** on the dev server briefly relays the WebRTC offer/answer (signaling only).
4. Devices connect **directly**; clipboard text never passes through the server.

**One-way only:** the host sends text; guests can view and copy but cannot edit or send back.

## Development

```bash
npm install
npm run dev
```

Both devices must use the **same dev server** (same machine IP and port), e.g. `https://192.168.1.4:5173`.

### Mobile / LAN

- Use **`https://`** (provided by the dev setup) so the camera works on phones.
- Accept the self-signed certificate warning on the phone.
- Allow camera permission when joining as guest.

## Roles

| Role | Actions |
|------|---------|
| Host (PC) | Start as host → show QR → wait |
| Guest (phone) | Join as guest → scan host QR once → wait for connected |

## Stack

- React + Vite + TypeScript
- WebRTC + local WebSocket signaling (`/signaling`)
- `react-qr-code` / `@yudiel/react-qr-scanner`
