import Select from 'react-select'

export const SelectBeforename = ({ value, onSelect }) => {
  // console.log('value', value)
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

  const options = [
    {
      value: 'Ing.',
      label: 'Ing.'
    },
    {
      value: 'Lic.',
      label: 'Lic.'
    },
    {
      value: 'CPC.',
      label: 'CPC.'
    }
  ]

  let beforenameValue
  if (value) {
    beforenameValue = options.find(
      item => item.value === value || item.label === value
    )
  }

  return (
    <Select
      placeholder='Usar ante nombre'
      options={options}
      value={beforenameValue}
      onChange={onSelect}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
