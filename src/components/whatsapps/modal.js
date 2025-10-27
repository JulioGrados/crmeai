import { Modal } from '../base'
import { useState } from 'react'

import { SendWhatsApp } from './send'
import { ModalEvent } from './styles'

export const WhatsappModal = ({ children, event, menu, disabled, dialog }) => {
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
      <ModalEvent menu={menu} onClick={openModal}>
        {children}
      </ModalEvent>
      <Modal visible={show} onClose={closeModal} title='Plantilla de Whatsapp'>
        <SendWhatsApp onSuccess={closeModal} whatsapp={event} />
      </Modal>
    </>
  )
}
