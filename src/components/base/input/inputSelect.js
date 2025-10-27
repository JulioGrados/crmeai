import { useState, useEffect } from 'react'
import { Input, Select } from '../../base'

import { FormElementMedio } from './styles'

export const InputSelect = ({
  input,
  select,
  valueInput,
  valueSelect,
  onChange
}) => {
  const [data, setData] = useState({ valueInput, valueSelect })

  useEffect(() => {
    data.valueInput = valueInput
    data.valueSelect = valueSelect
    setData(data)
  }, [valueInput, valueSelect])

  const handleChange = (name, value) => {
    data[name] = value
    setData(data)
    onChange(data)
  }

  const customStyles = {
    menu: (provided, state) => ({
      ...provided
    }),
    option: (provided, state) => ({
      ...provided,
      height: '30px',
      minHeight: '30px',
      lineHeight: '30px',
      padding: '0px 5px'
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      height: '30px',
      minHeight: '30px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  return (
    <>
      <FormElementMedio>
        <Input
          {...input}
          value={valueInput}
          onChange={value => handleChange('valueInput', value)}
        />
      </FormElementMedio>
      <FormElementMedio>
        <Select
          {...select}
          value={valueSelect}
          onChange={value => handleChange('valueSelect', value)}
          styles={customStyles}
        />
      </FormElementMedio>
    </>
  )
}
