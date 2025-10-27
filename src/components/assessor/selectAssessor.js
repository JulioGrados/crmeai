import { useAssessor, useDeals } from '../../hooks'
import { Select } from '../base'

export const SelectAssessor = ({ assessor, name, onChange, disabled, general = false }) => {
  const { assessors } = useAssessor()

  const { deal } = useDeals()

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

  const options = general
    ? assessors.map(item => ({
      ...item,
      value: item._id,
      label: item.username
    }))
    : deal
      ? [
          {
            ...deal.assessor,
            value: deal.assessor.ref,
            label: deal.assessor.username
          }
        ]
      : assessors.map(item => ({
        ...item,
        value: item._id,
        label: item.username
      }))

  const selectValue = assessor
    ? {
        ...assessor,
        value: assessor._id || assessor.ref,
        label: assessor.username
      }
    : undefined

  const handleCahnge = item => {
    if (item) {
      onChange(
        {
          ...item,
          ref: item.value
        },
        name
      )
    }
  }

  return (
    <Select
      placeholder='Selecciona el asesor'
      isDisabled={disabled}
      options={options}
      value={selectValue}
      onChange={handleCahnge}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}
