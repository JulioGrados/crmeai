import { FormCheckBoxStyled, FormCheckBoxSpan } from './styles'

export const Checkbox = ({
  onChange,
  name,
  value = false,
  label,
  ...props
}) => {
  const handleChange = e => {
    onChange && onChange(e.target.checked, name)
  }
  return (
    <FormCheckBoxStyled>
      <input
        type='checkbox'
        value={value}
        checked={value}
        onChange={handleChange}
        {...props}
      />
      <FormCheckBoxSpan>{label}</FormCheckBoxSpan>
    </FormCheckBoxStyled>
  )
}
