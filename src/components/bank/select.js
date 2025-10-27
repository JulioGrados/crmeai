import { Select } from '../base'

const options = [
  {
    label: 'Pago Efectivo',
    value: 'Pago Efectivo',
    code: 'PEF'
  },
  {
    label: 'Interbank',
    value: 'Interbank',
    code: 'INT'
  },
  {
    label: 'Interbank Ahorros',
    value: 'Interbank Ahorros',
    code: 'ITA'
  },
  {
    label: 'Yape',
    value: 'Yape',
    code: 'YAP'
  },
  {
    label: 'Plin',
    value: 'Plin',
    code: 'PLI'
  },
  {
    label: 'BCP',
    value: 'BCP',
    code: 'BCP'
  },
  {
    label: 'BBVA',
    value: 'BBVA',
    code: 'BBVA'
  },
  {
    label: 'Banco de la Nación',
    value: 'Banco de la Nación',
    code: 'BN'
  },
  {
    label: 'Banco de la Nación Ahorros',
    value: 'Banco de la Nación Ahorros',
    code: 'BNA'
  },
  {
    label: 'Scotiabank',
    value: 'Scotiabank',
    code: 'SCK'
  },
  {
    label: 'Paypal',
    value: 'Paypal',
    code: 'PP'
  },
  {
    label: 'Lukita',
    value: 'Lukita',
    code: 'LUK'
  },
  {
    label: 'Pago Link',
    value: 'Pago Link',
    code: 'PAG'
  },
  {
    label: 'Western Union',
    value: 'Western Union',
    code: 'WU'
  },
  {
    label: 'Paycash',
    value: 'Paycash',
    code: 'PAY'
  },
  {
    label: 'InnovacionLink',
    value: 'InnovacionLink',
    code: 'EAILINK'
  }
]

export const SelectBank = ({ required, bank, onChange, disabled }) => {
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

  const selectValue = bank
    ? options.find(element => element.code === bank.code)
    : undefined

  const handleCahnge = item => {
    item.name = item.label
    onChange(item, 'bank')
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
