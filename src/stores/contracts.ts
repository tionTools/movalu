import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useContractsStore = defineStore('contracts', () => {
  const mismatch = ref(false)

  /** The server runs other contracts than this build: only a reload can fix it. */
  function reportMismatch() {
    mismatch.value = true
  }

  return { mismatch, reportMismatch }
})
