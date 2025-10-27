import { Modal } from '../base'
import { useState } from 'react'

import { CallForm } from './callForm'

import { CallModalEvent } from './styles'
import { useCalls } from '../../hooks'

export const CallModal = ({ children, event, menu, disabled, dialog }) => {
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
      <CallModalEvent menu={menu} onClick={openModal}>
        {children}
      </CallModalEvent>
      <Modal
        visible={show}
        onClose={closeModal}
        title={event ? event.name : 'Programar Llamada'}
      >
        <CallForm onSuccess={closeModal} call={event} />
      </Modal>
    </>
  )
}
