import Select from 'react-select'

export const SelectStudent = ({ value, onSelect, items }) => {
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

  const options = items.map(item => ({
    label: item.student && item.student.ref ? item.student.ref.firstName + ' ' + item.student.ref.lastName : item.student.names,
    value: item.student && item.student.ref ? item.student.ref.email : item.student.email,
    ref: item.student && item.student.ref
  }))

  let originValue
  if (value) {
    originValue = options.find(
      item => item.label === value.names || item.value === value.email
    )
  }

  return (
    <Select
      placeholder='Selecciona estudiante'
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
