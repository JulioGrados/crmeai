import { Modal } from '../base'
import { useState } from 'react'

import { PauseForm } from './pauseForm'

export const PauseModal = ({ children, deal }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => changeShow(true)
  const closeModal = () => changeShow(false)

  return (
    <>
      <a onClick={openModal}>{children}</a>
      <Modal visible={show} onClose={closeModal} title='Pausar Trato'>
        <PauseForm onSuccess={closeModal} deal={deal} />
      </Modal>
    </>
  )
}
