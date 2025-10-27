import { InputSelect } from '../base'

const options = {
  email: [
    { label: 'Principal', value: 'Principal', isDisabled: true },
    { label: 'Personal', value: 'Personal' },
    { label: 'Trabajo', value: 'Trabajo' },
    { label: 'Otro', value: 'Otro' }
  ],
  mobile: [
    { label: 'Principal', value: 'Principal', isDisabled: true },
    { label: 'Personal', value: 'Personal' },
    { label: 'Whatsapp', value: 'Whatsapp' },
    { label: 'Trabajo', value: 'Trabajo' },
    { label: 'Anulado', value: 'Anulado' },
    { label: 'Casa', value: 'Casa' },
    { label: 'Otro', value: 'Otro' }
  ]
}

export const Element = ({ id, value, use, onChange, type }) => {
  const handleChange = ({ valueInput, valueSelect }) => {
    onChange({
      id,
      value: valueInput,
      use: valueSelect ? valueSelect.label : 'Personal'
    })
  }

  const typeInput =
    type === 'email' ? 'email' : type === 'mobile' ? 'number' : 'text'
  const placeholder =
    type === 'email' ? 'Correo' : type === 'mobile' ? 'Celular' : ''

  return (
    <>
      <InputSelect
        input={{
          placeholder,
          type: typeInput,
          name: 'value',
          required: true
        }}
        select={{
          options: options[type],
          isDisabled: id === 'principal',
          isSearchable: false
        }}
        valueInput={value}
        valueSelect={{ label: use, value: use }}
        onChange={handleChange}
      />
    </>
  )
}
