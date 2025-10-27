import { Modal } from '../base'
import { useState } from 'react'

import { TraslateForm } from './traslateForm'

export const TraslateModal = ({ children, deal }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => changeShow(true)
  const closeModal = () => {
    changeShow(false)
  }
  return (
    <>
      <a onClick={openModal}>{children}</a>
      <Modal visible={show} onClose={closeModal} title='Trasladar trato'>
        <TraslateForm onSuccess={closeModal} deal={deal} />
      </Modal>
    </>
  )
}
