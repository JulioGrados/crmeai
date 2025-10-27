import { Modal } from '../base'
import { useState } from 'react'

import { CourseInfo } from './course'

import { ModalEvent } from './styles'

export const CourseModal = ({ children, event, menu, disabled, dialog }) => {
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
      <Modal visible={show} onClose={closeModal} title='Información del Curso'>
        <CourseInfo onSuccess={closeModal} course={event} />
      </Modal>
    </>
  )
}
