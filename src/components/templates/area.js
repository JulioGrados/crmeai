import { Select } from '../base'

const options = [
  {
    label: 'Tratos',
    value: 'sales'
  },
  {
    label: 'Contabilidad',
    value: 'accounting'
  }
]

export const SelectArea = ({ area, onChange, name }) => {
  let selected
  if (area) {
    selected = options.find(item => item.value === area)
  }

  const handleChange = area => {
    if (area) {
      onChange(area.value, name)
    } else {
      onChange('', name)
    }
  }

  return (
    <Select
      placeholder='Escoge un area'
      options={options}
      value={selected}
      onChange={handleChange}
    />
  )
}
