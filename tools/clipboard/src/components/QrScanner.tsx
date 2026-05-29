import { Scanner, type IScannerError } from "@yudiel/react-qr-scanner"
import { useMemo, useRef, useState } from "react"
import { isRoomQr } from "@/lib/room-qr"
import { cn } from "@/lib/utils"

type QrScannerProps = {
  onScan: (text: string) => void
  label: string
}

function errorMessage(error: IScannerError): string {
  switch (error.kind) {
    case "insecure-context":
      return "Camera is blocked on HTTP. Open this app via https:// on your PC’s network address (see dev server output), then accept the certificate warning in Chrome."
    case "permission-denied":
      return "Camera permission was denied. Allow camera access for this site in Chrome settings, then reload."
    case "no-camera":
      return "No camera was found on this device."
    case "in-use":
      return "The camera is already in use by another app. Close it and try again."
    case "overconstrained":
      return "Could not use the rear camera. Try again or use a different browser."
    default:
      return error.message || "Could not start the camera."
  }
}

export function QrScanner({ onScan, label }: QrScannerProps) {
  const lastScan = useRef<string>("")
  const lastAt = useRef(0)
  const [cameraError, setCameraError] = useState<string | null>(null)

  const insecureHint = useMemo(() => {
    if (typeof window === "undefined" || window.isSecureContext) return null
    const host = window.location.hostname
    return `You opened http://${host} — mobile browsers block the camera on plain HTTP over the network. Use the https:// link from your dev server (port ${window.location.port || "5173"}) and accept the security warning.`
  }, [])

  const handleScan = (detected: { rawValue: string }[]) => {
    const text = detected[0]?.rawValue
    if (!text || !isRoomQr(text)) return

    const now = Date.now()
    if (text === lastScan.current && now - lastAt.current < 1500) return
    lastScan.current = text
    lastAt.current = now
    onScan(text)
  }

  const handleError = (error: IScannerError) => {
    setCameraError(errorMessage(error))
  }

  const blocked = Boolean(insecureHint || cameraError)

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <p className="text-center text-sm text-muted-foreground">{label}</p>

      {insecureHint && (
        <div
          role="alert"
          className="w-full rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-amber-950 dark:text-amber-100"
        >
          {insecureHint}
        </div>
      )}

      {cameraError && !insecureHint && (
        <div
          role="alert"
          className="w-full rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {cameraError}
        </div>
      )}

      <div
        className={cn(
          "w-full overflow-hidden rounded-xl border border-border",
          blocked && "pointer-events-none opacity-40",
        )}
      >
        <Scanner
          onScan={handleScan}
          onError={handleError}
          constraints={{ facingMode: { ideal: "environment" } }}
          formats={["qr_code"]}
          styles={{
            container: { width: "100%", aspectRatio: "1" },
          }}
        />
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Point your camera at the host&apos;s room QR code.
      </p>
    </div>
  )
}
