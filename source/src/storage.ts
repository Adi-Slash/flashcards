export type StorageUser = {
  id: string
  username: string
  password: string
}

type RootData = {
  users: StorageUser[]
}

const ROOT_KEY = 'spanishFlashcards:v1'

function isBrowserStorageAvailable(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false
  try {
    const testKey = '__storage_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}

function readRoot(): RootData {
  if (!isBrowserStorageAvailable()) {
    return { users: [] }
  }

  const raw = window.localStorage.getItem(ROOT_KEY)
  if (!raw) {
    return { users: [] }
  }

  try {
    const parsed = JSON.parse(raw) as Partial<RootData>
    if (!parsed || !Array.isArray(parsed.users)) {
      return { users: [] }
    }
    return {
      users: parsed.users.map((u) => ({
        id: String(u.id),
        username: String(u.username),
        password: String(u.password),
      })),
    }
  } catch {
    // Corrupt JSON should not crash the app; reset to defaults.
    return { users: [] }
  }
}

function writeRoot(next: RootData): void {
  if (!isBrowserStorageAvailable()) return
  try {
    window.localStorage.setItem(ROOT_KEY, JSON.stringify(next))
  } catch {
    // Swallow quota or serialization errors; app should keep working.
  }
}

export function getAllUsers(): StorageUser[] {
  return readRoot().users
}

export function findUserByUsername(username: string): StorageUser | undefined {
  const all = readRoot().users
  const normalized = username.trim().toLowerCase()
  return all.find((u) => u.username.trim().toLowerCase() === normalized)
}

export function createUser(input: {
  username: string
  password: string
}): { ok: true; user: StorageUser } | { ok: false; error: 'duplicate' | 'invalid' } {
  const username = input.username.trim()
  const password = input.password

  if (!username || !password) {
    return { ok: false, error: 'invalid' }
  }

  const root = readRoot()
  const normalized = username.toLowerCase()
  const exists = root.users.some((u) => u.username.trim().toLowerCase() === normalized)

  if (exists) {
    return { ok: false, error: 'duplicate' }
  }

  const newUser: StorageUser = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    username,
    password,
  }

  const next: RootData = {
    ...root,
    users: [...root.users, newUser],
  }

  writeRoot(next)
  return { ok: true, user: newUser }
}


