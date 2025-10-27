import React from 'react'
import { ButtonStyled } from './styles'

export const Button = React.forwardRef(({ children, ...props }, ref) => {
  return (
    <ButtonStyled ref={ref} {...props}>
      {children}
    </ButtonStyled>
  )
})
