import { Modal } from '../base'
import { useState } from 'react'

import { SendEmail } from './send'

import { ModalEvent } from './styles'

export const EmailModal = ({ children, event, menu, disabled, dialog }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => {
    !disabled && changeShow(true)
    dialog && dialog(true)
  }
  const closeModal = () => {
    changeShow(false)
    dialog && dialog(false)
  }

  return (
    <>
      <ModalEvent onClick={openModal} menu={menu}>
        {children}
      </ModalEvent>
      <Modal visible={show} onClose={closeModal} title='Plantilla de Email'>
        <SendEmail onSuccess={closeModal} email={event} />
      </Modal>
    </>
  )
}
