import { Select } from '../base'

import { ChangePrice } from './changePrice'

import { SelectCourseStyled } from './styles'

export const SelectCourse = ({ courses = [], course, onChange, disabled }) => {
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
  const options = courses.map(course => ({
    ...course,
    label: course.name,
    value: course._id,
    ref: course._id
  }))

  const handleChangePrice = price => {
    onChange({
      ...course,
      price
    })
  }

  const value = course
    ? { ...course, label: course.name, value: course.ref }
    : undefined

  return (
    <>
      <SelectCourseStyled course={course}>
        <Select
          isDisabled={disabled}
          placeholder='Elige un curso...'
          options={options}
          value={value}
          onChange={onChange}
          className="single-select"
          classNamePrefix="react-select"
          menuPlacement="auto"
          maxMenuHeight={70}
          styles={customStyles}
        />
      </SelectCourseStyled>
      {course && (
        <ChangePrice
          value={course.price}
          onChange={handleChangePrice}
          disabled={disabled}
        />
      )}
    </>
  )
}
