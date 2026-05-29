import type { Server } from "node:http"
import type { Plugin, PreviewServer, ViteDevServer } from "vite"
import { attachSignaling } from "./server/signaling"

function attach(server: ViteDevServer | PreviewServer): void {
  const httpServer = server.httpServer
  if (!httpServer) return

  const onListening = () => {
    attachSignaling(httpServer as unknown as Server)
  }

  if (httpServer.listening) {
    onListening()
  } else {
    httpServer.once("listening", onListening)
  }
}

export function signalingPlugin(): Plugin {
  return {
    name: "clipboard-signaling",
    configureServer(server) {
      attach(server)
    },
    configurePreviewServer(server) {
      attach(server)
    },
  }
}
