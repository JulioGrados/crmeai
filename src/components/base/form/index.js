import React, { useRef } from 'react'

import { FormStyled } from './styles'

export const Form = ({ children, onSubmit }) => {
  const form = useRef(null)

  const handleSubmit = async e => {
    e.preventDefault()
    if (onSubmit) {
      const resp = await onSubmit()
      if (resp && resp.success && form.current) {
        form.current.reset()
      }
    }
  }

  return (
    <FormStyled onSubmit={handleSubmit} ref={form}>
      {children}
    </FormStyled>
  )
}
