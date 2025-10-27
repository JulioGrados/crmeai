import Select from 'react-select'

export const SelectModality = ({ value, onChange }) => {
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
    'Físico',
    'Virtual'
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
  // console.log('value', value)
  // console.log('originValue', originValue)
  return (
    <Select
      placeholder='Selecciona modalidad del certificado'
      options={options}
      value={originValue}
      onChange={onChange}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
