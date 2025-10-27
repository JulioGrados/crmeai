import { Modal } from '../base'
import { useState } from 'react'

import { AccountForm } from './form'

import { CallModalEvent } from './styles'

export const AccountModal = ({ children, event, menu, disabled, dialog }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => {
    !disabled && changeShow(true)
    dialog(true)
  }
  const closeModal = () => {
    changeShow(false)
    dialog(false)
  }

  return (
    <>
      <CallModalEvent menu={menu} onClick={openModal}>
        {children}
      </CallModalEvent>
      <Modal
        visible={show}
        onClose={closeModal}
        title='Creación de estudiantes e inscripción a cursos'
      >
        <AccountForm onSuccess={closeModal} account={event} />
      </Modal>
    </>
  )
}
