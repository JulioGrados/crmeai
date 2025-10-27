import Select from 'react-select'

export const SelectDocument = ({ value, onSelect }) => {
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

  const items = [
    'DNI',
    'Carné de Extranjería',
    'Pasaporte',
    'Otros',
    'AR DNI',
    'BO DNI',
    'BR DNI',
    'CL DNI',
    'CO DNI',
    'CR DNI',
    'CU DNI',
    'DO DNI',
    'EC DNI',
    'MX DNI',
    'PA DNI',
    'PY DNI',
    'UY DNI',
    'VE DNI'
  ]

  const options = items.map(item => ({
    value: item,
    label: item
  }))

  let originValue
  if (value) {
    originValue = options.find(
      item => item.value === value || item.label === value
    )
  }

  return (
    <Select
      placeholder='Selecciona el tipo de documento'
      options={options}
      value={originValue}
      onChange={onSelect}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
