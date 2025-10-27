import { Select } from '../base'
import { useCourses } from '../../hooks'

export const SelectCourse = ({ course, onChange, disabled }) => {
  const { list } = useCourses()

  const customStyles = {
    menu: (provided, state) => ({
      ...provided
    }),
    option: (provided, state) => ({
      ...provided,
      // height: '30px',
      // minHeight: '30px',
      // lineHeight: '30px',
      padding: '0px 5px'
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      height: '30px',
      minHeight: '30px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  const options = list.map(course => ({
    ...course,
    label: course.name,
    value: course._id,
    ref: course._id
  }))

  const value = course
    ? { ...course, label: course.name, value: course.ref }
    : undefined

  return (
    <Select
      isDisabled={disabled}
      placeholder='Elige un curso...'
      options={options}
      value={value}
      onChange={onChange}
      styles={customStyles}
    />
  )
}
