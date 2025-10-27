import { useState } from 'react'

export const useStorage = (initialValue = {}) => {
  const [storage, setStorage] = useState(initialValue)

  const setItem = (key, value) => {
    const newStorage = {
      ...storage,
      [key]: value
    }
    setStorage(newStorage)
  }

  const getItem = key => {
    return storage[key]
  }

  const cleanItem = key => {
    const newStorage = {
      ...storage,
      [key]: undefined
    }
    setStorage(newStorage)
  }

  const cleanStorage = () => {
    setStorage({})
  }

  const setItems = items => {
    setStorage({
      ...storage,
      ...items
    })
  }

  return {
    storage,
    setItem,
    getItem,
    cleanItem,
    setStorage,
    cleanStorage,
    setItems
  }
}
