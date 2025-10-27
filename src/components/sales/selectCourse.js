import { useEffect, useState } from 'react'
import Select from 'react-select'

export const SelectCourse = ({ value, onChange, items, empty = false }) => {
  const [options, setOptions] = useState([])
  const [originValue, setOriginValue] = useState('none')

  useEffect(() => {
    const courses = items.map(item => ({
      label: item.name,
      value: item.name,
      price: item.price,
      agreement: item.agreement,
      ref: item.ref
    }))
    setOptions(courses)
  }, [items])
  // console.log('items', items)
  useEffect(() => {
    if (value) {
      setOriginValue(options.find(
        item => item.label === value.name
      ))
    }
  }, [value])

  useEffect(() => {
    if (empty) {
      setOriginValue('none')
    }
  }, [empty])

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

  const handleChange = item => {
    onChange(item)
    setOriginValue(item)
  }

  return (
    <Select
      placeholder='Selecciona cursos'
      options={options}
      value={originValue}
      onChange={handleChange}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
