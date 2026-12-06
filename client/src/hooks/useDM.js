import { useEffect, useRef, useCallback } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { friendService } from "../services/friendService"
import { getDmSocket, joinDm, sendDm } from "../services/dmSocketService"

export function useDM(friendId) {
  const joined = useRef(false)
  const queryClient = useQueryClient()

  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["dm", friendId],
    queryFn: () => friendService.history(friendId).then((r) => r.data || []),
    enabled: Boolean(friendId),
  })

  useEffect(() => {
    if (!friendId) return

    const socket = getDmSocket()

    if (!joined.current) {
      joinDm(friendId)
      joined.current = true
    }

    const onMessage = (msg) => {
      queryClient.setQueryData(["dm", friendId], (prev = []) => [...prev, msg])
    }

    socket.on("dm:message", onMessage)
    return () => {
      socket.off("dm:message", onMessage)
      joined.current = false
    }
  }, [friendId, queryClient])

  const send = useCallback(
    (content) => sendDm(friendId, content),
    [friendId]
  )

  return { messages, send, isLoading }
}
