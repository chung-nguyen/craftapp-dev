import { ClipboardPanel } from "@/components/ClipboardPanel"
import { QrDisplay } from "@/components/QrDisplay"
import { QrScanner } from "@/components/QrScanner"
import { Button } from "@/components/ui/button"
import { useWebRtcClipboard } from "@/hooks/useWebRtcClipboard"
import { ArrowLeft, Monitor, Smartphone } from "lucide-react"

function App() {
  const {
    phase,
    qrChunks,
    connectionState,
    role,
    receivedText,
    error,
    roomId,
    startAsHost,
    startAsGuest,
    handleRoomScan,
    sendText,
    copyReceived,
    reset,
  } = useWebRtcClipboard()

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4">
          {phase !== "home" && (
            <Button variant="ghost" size="icon-sm" onClick={reset} aria-label="Back">
              <ArrowLeft />
            </Button>
          )}
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Clipboard Share</h1>
            <p className="text-sm text-muted-foreground">
              Host broadcasts text — guests receive only
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-8">
        {error && (
          <div
            role="alert"
            className="mb-6 w-full max-w-lg rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        {phase === "home" && (
          <div className="flex w-full max-w-md flex-col gap-4">
            <p className="text-center text-sm text-muted-foreground">
              The host shares text one-way to guests. Guests scan the host&apos;s
              QR once to connect, then receive read-only updates.
            </p>
            <Button className="h-auto flex-col gap-2 py-6" onClick={startAsHost}>
              <Monitor className="size-6" />
              <span className="font-medium">Start as host</span>
              <span className="text-xs font-normal opacity-80">
                Broadcast text to guests who scan your QR
              </span>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col gap-2 py-6"
              onClick={startAsGuest}
            >
              <Smartphone className="size-6" />
              <span className="font-medium">Join as guest</span>
              <span className="text-xs font-normal opacity-80">
                Receive text from the host (read-only)
              </span>
            </Button>
          </div>
        )}

        {phase === "host-offer" && (
          <div className="flex w-full flex-col items-center gap-6">
            <QrDisplay
              chunks={qrChunks}
              index={0}
              onIndexChange={() => {}}
              title="Room code"
              hint="On the other device, choose Join as guest and scan this code. Stay on this screen until connected."
            />
            {roomId && (
              <p className="font-mono text-xs text-muted-foreground">Room: {roomId}</p>
            )}
            <p className="text-sm text-muted-foreground">
              Waiting for guest… ({connectionState})
            </p>
          </div>
        )}

        {phase === "guest-scan-offer" && (
          <QrScanner
            label="Scan the host's room QR code"
            onScan={handleRoomScan}
          />
        )}

        {phase === "guest-waiting" && (
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-sm font-medium">Pairing…</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Sending connection details to the host. This usually takes a few
              seconds.
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {connectionState}
            </p>
          </div>
        )}

        {phase === "connected" && role && (
          <ClipboardPanel
            role={role}
            connectionState={connectionState}
            receivedText={receivedText}
            onSend={sendText}
            onCopyReceived={copyReceived}
            onDisconnect={reset}
          />
        )}
      </main>
    </div>
  )
}

export default App
