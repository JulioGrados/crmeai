import { Modal } from '../base'
import { useState } from 'react'

import { ReassignedForm } from './reassignedForm'

export const ReassignedModal = ({ children, deal }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => changeShow(true)
  const closeModal = () => {
    changeShow(false)
  }
  return (
    <>
      <a onClick={openModal}>{children}</a>
      <Modal visible={show} onClose={closeModal} title='Reasignar Trato'>
        <ReassignedForm onSuccess={closeModal} deal={deal} />
      </Modal>
    </>
  )
}
