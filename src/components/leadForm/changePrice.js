import { useState, useEffect } from 'react'

import { PlusChangePrice } from './styles'

export const ChangePrice = ({ value, onChange, disabled }) => {
  const [price, setPrice] = useState(value)

  useEffect(() => setPrice(value), [value])

  const handleChangePrice = newPrice => {
    setPrice(newPrice)
    onChange(newPrice)
  }

  return (
    <PlusChangePrice
      disabled={disabled}
      placeholder='S/.'
      value={price}
      type='number'
      onChange={handleChangePrice}
    />
  )
}
