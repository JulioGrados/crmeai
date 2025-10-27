import { FormTextarea } from './styles'

export const TextArea = ({ onChange, value = '', name, ...props }) => {
  const handleChange = e => {
    onChange(e.target.value, name)
  }
  return (
    <FormTextarea
      onChange={handleChange}
      value={value}
      {...props}
    />
  )
}
