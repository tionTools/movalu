import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { mousePositionSchema } from '@movalution/contracts'
import type { Cursor, CursorLeft, MousePosition } from '@movalution/contracts'
import { useClientStore } from '@/stores/client'
import { useSocketStore } from '@/stores/socket'

export const useMouseStore = defineStore('mouse', () => {
  const socketStore = useSocketStore()
  const cursors = ref<Cursor[]>([])
  const watching = ref(false)

  function handleSnapshot(snapshot: Cursor[]) {
    cursors.value = snapshot.filter(
      (cursor) => mousePositionSchema.safeParse(cursor.position).success,
    )
  }

  function handleMoved({ id, position }: Cursor) {
    const result = mousePositionSchema.safeParse(position)
    if (!result.success) return

    const cursor = cursors.value.find((c) => c.id === id)
    if (cursor) {
      cursor.position = result.data
    } else {
      cursors.value.push({ id, position: result.data })
    }
  }

  function handleLeft({ id }: CursorLeft) {
    const index = cursors.value.findIndex((c) => c.id === id)
    if (index !== -1) {
      cursors.value.splice(index, 1)
    }
  }

  socketStore.onConnected((socket) => {
    socket.on('mouse:snapshot', handleSnapshot)
    socket.on('mouse:moved', handleMoved)
    socket.on('mouse:left', handleLeft)
  })

  // The server moves a subscriber to the new page and sends its snapshot; the old cursors go now.
  watch(
    () => useClientStore().routeKey,
    () => {
      cursors.value = []
    },
  )

  socketStore.onDisconnected(() => {
    cursors.value = []
    watching.value = false
  })

  function move(position: MousePosition) {
    socketStore.socket?.emit('mouse:move', position)
  }

  function subscribe() {
    socketStore.socket?.emit('mouse:subscribe')
    watching.value = true
  }

  function unsubscribe() {
    socketStore.socket?.emit('mouse:unsubscribe')
    watching.value = false
    cursors.value = []
  }

  function toggle() {
    if (watching.value) {
      unsubscribe()
    } else {
      subscribe()
    }
  }

  return { cursors, watching, move, subscribe, unsubscribe, toggle }
})
