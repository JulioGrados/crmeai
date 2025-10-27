import { Modal } from '../base'
import { useState } from 'react'

import { LostForm } from './lostForm'

export const LostModal = ({ children, deal }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => changeShow(true)
  const closeModal = () => {
    changeShow(false)
  }
  return (
    <>
      <a onClick={openModal}>{children}</a>
      <Modal visible={show} onClose={closeModal} title='Perder usuario'>
        <LostForm onSuccess={closeModal} deal={deal} />
      </Modal>
    </>
  )
}
