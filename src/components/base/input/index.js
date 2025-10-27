import React from 'react'
import { InputStyled } from './styles'

export const Input = React.forwardRef(
  ({ value = '', onChange, ...props }, ref) => {
    const handleChange = e => {
      const { name, value, files } = e.target
      if (props.type && props.type === 'file') {
        onChange && onChange(files[0], name)
      } else {
        onChange && onChange(value, name)
      }
    }
    const { isGenerate = '' } = { ...props }
    return (
      <InputStyled
        {...props}
        value={value}
        onChange={handleChange}
        ref={ref}
        isGenerate={isGenerate}
      />
    )
  }
)
