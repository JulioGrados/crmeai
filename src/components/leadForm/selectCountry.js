import Select from 'react-select'
import countriesData from 'utils/functions/countries'

export const SelectCountry = ({ value, onSelect }) => {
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

  const options = countriesData.map(item => ({
    ...item,
    value: item.name,
    label: item.name
  }))

  let countryValue
  if (value) {
    countryValue = options.find(
      item => item.name === value || item.code === value
    )
  }

  return (
    <Select
      placeholder='Selecciona tu país'
      options={options}
      value={countryValue}
      onChange={onSelect}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
