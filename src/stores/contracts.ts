import { ref } from 'vue'
import { defineStore } from 'pinia'

import { useConfirmStore } from '@/stores/confirm'

export const useContractsStore = defineStore('contracts', () => {
  const mismatch = ref(false)

  /** The server runs other contracts than this build: only a reload can fix it. */
  function reportMismatch() {
    if (mismatch.value) return
    mismatch.value = true
    void useConfirmStore().confirm({
      title: 'Movalution has been updated',
      description: 'Reload the page to keep voting and see who is online.',
      confirmText: 'Reload',
      cancelText: false,
      status: 'info',
      action: () => window.location.reload(),
    })
  }

  return { mismatch, reportMismatch }
})
