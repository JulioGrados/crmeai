import { Select } from '../base'
import { useAgreements } from '../../hooks'

export const SelectAgreement = ({ agreement, onChange, name, disabled }) => {
  const { list } = useAgreements()

  const customStyles = {
    menu: (provided, state) => ({
      ...provided
    }),
    option: (provided, state) => ({
      ...provided
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      height: '34px',
      minHeight: '34px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  const options = list.map(agreement => ({
    ...agreement,
    label: agreement.institution,
    value: agreement._id,
    ref: agreement._id
  }))

  const value = agreement
    ? { ...agreement, label: agreement.institution, value: agreement.ref }
    : undefined

  return (
    <Select
      isDisabled={disabled}
      placeholder='Elige convenio'
      options={options}
      value={value}
      onChange={course => onChange(course, name)}
      styles={customStyles}
    />
  )
}
