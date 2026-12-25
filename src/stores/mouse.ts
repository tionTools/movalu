import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useTimeoutFn } from '@vueuse/core'
import { mousePositionSchema } from '@movalution/contracts'
import type {
  Cursor,
  CursorLeft,
  CursorMove,
  CursorProfile,
  KeyUser,
  MousePosition,
  PublicProfile,
} from '@movalution/contracts'
import { useClientStore } from '@/stores/client'
import { useSocketStore } from '@/stores/socket'

export function cursorColorKey({ id, profile }: Cursor) {
  return 'colorKey' in profile ? profile.colorKey : id
}

const SENDING_IDLE_MS = 1_000

export const useMouseStore = defineStore('mouse', () => {
  const socketStore = useSocketStore()
  const cursors = ref<Cursor[]>([])
  const watching = ref(false)
  const { isPending: sending, start: markSending } = useTimeoutFn(() => {}, SENDING_IDLE_MS, {
    immediate: false,
  })
  // The server sends a newcomer's profile just before its first move.
  const pendingProfiles = new Map<KeyUser, PublicProfile>()

  function handleSnapshot(snapshot: Cursor[]) {
    cursors.value = snapshot.filter(
      (cursor) => mousePositionSchema.safeParse(cursor.position).success,
    )
  }

  function handleProfile({ id, profile }: CursorProfile) {
    const cursor = cursors.value.find((c) => c.id === id)
    if (cursor) {
      cursor.profile = profile
    } else {
      pendingProfiles.set(id, profile)
    }
  }

  function handleMoved({ id, position }: CursorMove) {
    const result = mousePositionSchema.safeParse(position)
    if (!result.success) return

    const cursor = cursors.value.find((c) => c.id === id)
    if (cursor) {
      cursor.position = result.data
      return
    }

    const profile = pendingProfiles.get(id)
    // No profile: a late move from the page we just left.
    if (!profile) return
    cursors.value.push({ id, position: result.data, profile })
    pendingProfiles.delete(id)
  }

  function handleLeft({ id }: CursorLeft) {
    pendingProfiles.delete(id)
    const index = cursors.value.findIndex((c) => c.id === id)
    if (index !== -1) {
      cursors.value.splice(index, 1)
    }
  }

  socketStore.onConnected((socket) => {
    // Still watching on connect means a pause or a renewal: the server knows nothing of the old socket.
    socket.on('connect', () => {
      if (watching.value) subscribe()
    })
    socket.on('mouse:snapshot', handleSnapshot)
    socket.on('mouse:moved', handleMoved)
    socket.on('mouse:profile', handleProfile)
    socket.on('mouse:left', handleLeft)
  })

  // The server moves a subscriber to the new page and sends its snapshot; the old cursors go now.
  watch(
    () => useClientStore().routeKey,
    () => {
      cursors.value = []
      pendingProfiles.clear()
    },
  )

  socketStore.onDisconnected(() => {
    if (socketStore.renewing) return
    cursors.value = []
    if (!socketStore.paused) watching.value = false
  })

  function move(position: MousePosition) {
    socketStore.socket?.emit('mouse:move', position)
    markSending()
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

  return { cursors, watching, sending, move, subscribe, unsubscribe, toggle }
})
