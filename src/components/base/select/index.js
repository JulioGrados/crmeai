import ReactSelect, { components } from 'react-select'

export const Select = ({ ...props }) => {
  const DropdownIndicator = propsDropdown => {
    return (
      <components.DropdownIndicator {...propsDropdown}>
        {props.indicator}
      </components.DropdownIndicator>
    )
  }
  return <ReactSelect {...props} components={{ DropdownIndicator }} />
}
