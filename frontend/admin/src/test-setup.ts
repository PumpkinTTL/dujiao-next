// Node 22+ 的实验性 webstorage 会向全局暴露一个不完整的 localStorage（无 clear/getItem
// 等方法），且该属性不会被 jsdom 测试环境覆盖，导致依赖 localStorage 的测试崩溃。
// 这里兜底装一个内存版 Storage，语义与标准一致，仅在其缺失或残缺时生效。
if (typeof localStorage === 'undefined' || typeof localStorage.clear !== 'function') {
  let store: Record<string, string> = {}
  const memoryStorage: Storage = {
    get length() {
      return Object.keys(store).length
    },
    clear: () => {
      store = {}
    },
    getItem: (key: string) => (Object.prototype.hasOwnProperty.call(store, key) ? (store[key] ?? null) : null),
    key: (index: number) => Object.keys(store)[index] ?? null,
    removeItem: (key: string) => {
      delete store[key]
    },
    setItem: (key: string, value: string) => {
      store[key] = String(value)
    },
  }
  Object.defineProperty(globalThis, 'localStorage', { value: memoryStorage, configurable: true, writable: true })
  Object.defineProperty(globalThis, 'sessionStorage', { value: memoryStorage, configurable: true, writable: true })
}
