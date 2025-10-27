import { useState } from 'react'

import {
  ConfirmStyled,
  ConfirmIcon,
  ConfirmAlert,
  ConfirmAlertOptions,
  ConfirmAlertText,
  ConfirmAlertOk,
  ConfirmAlertCancel,
  ConfirmRelative
} from './styles'

export const Confirm = ({ children, onOk, message }) => {
  const [show, setShow] = useState(false)

  const handleSuccess = () => {
    onOk()
    setShow(false)
  }
  const handleCancel = () => {
    setShow(false)
  }

  return (
    <ConfirmStyled>
      <ConfirmIcon onClick={() => setShow(true)}>{children}</ConfirmIcon>
      {show && (
        <ConfirmAlert>
          <ConfirmRelative>
            <ConfirmAlertText>{message}</ConfirmAlertText>
            <ConfirmAlertOptions>
              <ConfirmAlertCancel onClick={handleCancel}>
                Cancelar
              </ConfirmAlertCancel>
              <ConfirmAlertOk onClick={handleSuccess}>Aceptar</ConfirmAlertOk>
            </ConfirmAlertOptions>
          </ConfirmRelative>
        </ConfirmAlert>
      )}
    </ConfirmStyled>
  )
}
