import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Role = "host" | "guest"

type ClipboardPanelProps = {
  role: Role
  connectionState: RTCPeerConnectionState
  receivedText: string
  onSend: (text: string) => void
  onCopyReceived: () => void
  onDisconnect: () => void
}

export function ClipboardPanel({
  role,
  connectionState,
  receivedText,
  onSend,
  onCopyReceived,
  onDisconnect,
}: ClipboardPanelProps) {
  const [draft, setDraft] = useState("")
  const isHost = role === "host"
  const connected = connectionState === "connected"

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setDraft(text)
    } catch {
      /* user can type manually */
    }
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "size-2 rounded-full",
              connected ? "bg-emerald-500" : "bg-amber-500 animate-pulse",
            )}
          />
          <span className="text-sm text-muted-foreground capitalize">
            {connectionState} · {isHost ? "Host" : "Guest"}
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={onDisconnect}>
          Disconnect
        </Button>
      </div>

      {isHost && (
        <section className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="send-text">
            Share with guests
          </label>
          <textarea
            id="send-text"
            className="min-h-28 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            placeholder="Type or paste text to broadcast…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={!draft.trim() || !connected}
              onClick={() => onSend(draft)}
            >
              Send to guests
            </Button>
            <Button variant="outline" size="sm" onClick={pasteFromClipboard}>
              Paste from clipboard
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Guests receive updates only — they cannot edit or send text back.
          </p>
        </section>
      )}

      {!isHost && (
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium" htmlFor="received-text">
              From host
            </label>
            <Button
              variant="secondary"
              size="sm"
              disabled={!receivedText}
              onClick={onCopyReceived}
            >
              Copy
            </Button>
          </div>
          <textarea
            id="received-text"
            readOnly
            className="min-h-36 w-full resize-y rounded-lg border border-input bg-muted/40 px-3 py-2 text-sm"
            placeholder="Waiting for the host to send text…"
            value={receivedText}
          />
          <p className="text-xs text-muted-foreground">
            Read-only. Copy to your system clipboard to paste elsewhere.
          </p>
        </section>
      )}
    </div>
  )
}
