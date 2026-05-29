import { QRCode } from "react-qr-code"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type QrDisplayProps = {
  chunks: string[]
  index: number
  onIndexChange: (index: number) => void
  title: string
  hint: string
}

export function QrDisplay({
  chunks,
  index,
  onIndexChange,
  title,
  hint,
}: QrDisplayProps) {
  const value = chunks[index] ?? ""
  const multi = chunks.length > 1

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-center">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{hint}</p>
      </div>

      <div
        className={cn(
          "rounded-xl border border-border bg-white p-4 shadow-sm",
          "dark:bg-white",
        )}
      >
        {value ? (
          <QRCode value={value} size={240} level="M" />
        ) : (
          <div className="flex size-60 items-center justify-center text-sm text-muted-foreground">
            Preparing…
          </div>
        )}
      </div>

      {multi && (
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={index <= 0}
            onClick={() => onIndexChange(index - 1)}
          >
            Previous
          </Button>
          <span className="text-sm tabular-nums text-muted-foreground">
            {index + 1} / {chunks.length}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={index >= chunks.length - 1}
            onClick={() => onIndexChange(index + 1)}
          >
            Next
          </Button>
        </div>
      )}

      {multi && (
        <p className="max-w-xs text-center text-xs text-muted-foreground">
          Show each code on this device. The other device must scan all{" "}
          {chunks.length} codes in order.
        </p>
      )}
    </div>
  )
}
