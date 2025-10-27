import { Select } from '../base'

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

export const SelectCurrency = ({ required, currencies, currency, onChange, disabled }) => {
  const options = currencies && currencies.map(item => {
    return {
      label: item.name,
      code: item.code,
      symbol: item.symbol,
      value: item.code
    }
  })

  const selectValue = currency
    ? currency.code ? options.find(element => element.code === currency.code) : options.find(element => element.code === currency)
    : undefined

  const handleChange = item => {
    item.name = item.label
    onChange(item.code, 'currency')
  }

  return (
    <Select
      required={required}
      placeholder='Seleccionar'
      isDisabled={disabled}
      options={options}
      value={selectValue}
      onChange={handleChange}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
