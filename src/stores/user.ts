import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { addresses, getAddress } from '@/data'
import type { Address, UserProfile } from '@/types'
import { isRecord, readJson, writeJson } from '@/utils/storage'

const STORAGE_KEY = 'user'
const FALLBACK_NAME = '访客'
const FALLBACK_ADDRESS = addresses[0]?.id ?? 'addr_home'

function isProfile(value: unknown): value is UserProfile {
  if (!isRecord(value)) return false
  return typeof value.displayName === 'string' && typeof value.addressId === 'string'
}

function loadProfile(): UserProfile {
  const raw = readJson(STORAGE_KEY)
  if (!isProfile(raw)) {
    return { displayName: FALLBACK_NAME, addressId: FALLBACK_ADDRESS }
  }
  const addressId = getAddress(raw.addressId) ? raw.addressId : FALLBACK_ADDRESS
  const displayName = raw.displayName.trim() || FALLBACK_NAME
  return { displayName, addressId }
}

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile>(loadProfile())
  const savedPreferences = readJson('preferences')
  const preferences = ref({ soundEnabled: isRecord(savedPreferences) && savedPreferences.soundEnabled === true })
  function setSoundEnabled(enabled: boolean): void { preferences.value.soundEnabled = enabled; writeJson('preferences', preferences.value) }

  const address = computed<Address | undefined>(() => getAddress(profile.value.addressId))

  function setDisplayName(name: string): void {
    profile.value = { ...profile.value, displayName: name.trim() || FALLBACK_NAME }
  }

  function setAddressId(addressId: string): void {
    if (!getAddress(addressId)) return
    profile.value = { ...profile.value, addressId }
  }

  watch(profile, (value) => writeJson(STORAGE_KEY, value), { deep: true })

  return { preferences, setSoundEnabled, profile, address, setDisplayName, setAddressId }
})
