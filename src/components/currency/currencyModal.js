import { Modal } from '../base'
import { useState } from 'react'

// import { SendWhatsApp } from './send'
import { ModalEvent } from './styles'
import { CurrencyForm } from './currencyForm'

export const CurrencyModal = ({ children, event, menu, disabled, dialog }) => {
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
      <Modal visible={show} onClose={closeModal} title='Actualizar moneda'>
        <CurrencyForm onSuccess={closeModal} />
      </Modal>
    </>
  )
}
