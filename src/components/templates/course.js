import { Select } from '../base'
import { TableSelectCourse } from './styles'
import { useState, useEffect } from 'react'

export const SelectCourse = ({ courses, course, onChange, name }) => {
  const [selected, setSelected] = useState({})
  const options = courses.map(course => ({
    ...course,
    value: course._id,
    label: course.name
  }))

  const customStyles = {
    menu: (provided, state) => ({
      ...provided,
      height: '40px'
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

  useEffect(() => {
    setSelected({
      ...course,
      value: course._id,
      label: course.name
    })
  }, [user])

  const handleChange = item => {
    if (item) {
      onChange({
        ...item,
        name
      })
      setSelected({
        ...item,
        value: item._id,
        label: item.name
      })
    }
  }

  return (
    <TableSelectCourse>
      <Select
        placeholder='Escoge un curso'
        options={options}
        value={selected}
        onChange={handleChange}
        className="single-select"
        classNamePrefix="react-select"
        menuPlacement="auto"
        maxMenuHeight={40}
        styles={customStyles}
      />
    </TableSelectCourse>
  )
}
