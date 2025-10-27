import { Modal } from '../base'
import { useState } from 'react'

import { SaleForm } from './form'

import { ModalEvent } from './styles'

export const SaleModal = ({ children, event, menu, disabled, dialog }) => {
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
      <Modal visible={show} title='Venta'>
        <SaleForm onSuccess={closeModal} sale={event} />
      </Modal>
    </>
  )
}
