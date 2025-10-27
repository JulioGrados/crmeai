import { Modal } from '../base'
import { useState } from 'react'

import { ChargeModalEvent } from './styles'
import { useCalls } from '../../hooks'
import { ChargeForm } from './chargeForm'

export const ChargeModal = ({ children, event, menu, disabled, dialog }) => {
  const [show, changeShow] = useState(false)
  const { setStatusModal } = useCalls()

  const openModal = () => {
    !disabled && changeShow(true)
    dialog && dialog(true)
  }
  const closeModal = resp => {
    // if (resp && resp.isCompleted) {
    setStatusModal(false)
    // } else {
    changeShow(false)
    dialog && dialog(false)
    // }
  }

  return (
    <>
      <ChargeModalEvent menu={menu} onClick={openModal}>
        {children}
      </ChargeModalEvent>
      <Modal
        visible={show}
        onClose={closeModal}
        title={event ? event.name : 'Información referencia'}
      >
        <ChargeForm onSuccess={closeModal} charge={event} />
      </Modal>
    </>
  )
}
