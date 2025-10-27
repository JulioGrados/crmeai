import { Select } from '../base'
import { TableSelectCourse } from './styles'
import { useState, useEffect } from 'react'

export const SelectUser = ({ users, user, onChange, name }) => {
  const [selected, setSelected] = useState({})
  const options = users.map(user => ({
    ...user,
    value: user._id,
    label: user.names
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
      ...user,
      value: user._id,
      label: user.firstName ? user.firstName + ' ' + user.lastName : user.names
    })
  }, [user])

  const handleChange = item => {
    if (item) {
      onChange({
        ...item,
        name: name
      })
      setSelected({
        ...item,
        value: item._id,
        label: item.names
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
