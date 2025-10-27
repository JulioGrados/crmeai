import { Select } from '../base'

const options = [
  {
    label: 'Efectivo',
    value: 'Efectivo',
    code: 'Efectivo'
  },
  {
    label: 'Visa',
    value: 'Visa',
    code: 'Visa'
  },
  {
    label: 'Cheque',
    value: 'Cheque',
    code: 'Cheque'
  },
  {
    label: 'Deposito a cuenta',
    value: 'Deposito a cuenta',
    code: 'Deposito a cuenta'
  },
  {
    label: 'Credito',
    value: 'Credito',
    code: 'Credito'
  }
]

export const SelectPayment = ({ required, methodName, onChange, disabled }) => {
  const customStyles = {
    menu: (provided, state) => ({
      ...provided,
      height: '70px'
    }),
    option: (provided, state) => ({
      ...provided,
      height: '20px',
      minHeight: '20px',
      lineHeight: '20px',
      fontSize: '13px',
      padding: '0px 5px'
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      fontSize: '12px',
      height: '30px',
      minHeight: '30px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  const selectValue = methodName
    ? options.find(element => element.code === methodName)
    : undefined

  const handleCahnge = item => {
    item.name = item.label
    onChange(item.name, 'methodName')
  }

  return (
    <Select
      required={required}
      placeholder='Seleccionar'
      isDisabled={disabled}
      options={options}
      value={selectValue}
      onChange={handleCahnge}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
