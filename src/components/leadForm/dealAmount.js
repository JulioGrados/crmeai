import { InputSelect } from '../base'
import { useState, useEffect } from 'react'

const options = [{ label: 'Soles', value: 'pen' }]

export const DealAmount = ({ courses = [] }) => {
  const [amount, setAmount] = useState(0)

  const newCourses = courses
    .filter(course => course.status === 'Abierto')
    .slice()

  useEffect(() => {
    let amount = 0
    newCourses.forEach(item => {
      amount += parseFloat(item.price)
      if (item.currency) {
        currency = item.currency
      }
    })
    setAmount(amount)
  }, [newCourses])

  let currency = 'pen'

  const defaultOption = options.find(item => item.value === currency)

  return (
    <InputSelect
      input={{
        placeholder: 'S/.',
        type: 'number',
        disabled: true
      }}
      select={{
        options,
        isDisabled: true
      }}
      valueInput={amount}
      valueSelect={defaultOption}
    />
  )
}
