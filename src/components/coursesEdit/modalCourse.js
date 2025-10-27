import { Modal } from '../base'
import { useState } from 'react'

import { CourseInfo } from '../courses/modal'

import { ModalEvent } from '../leadForm/styles'

export const ModalCourse = ({ children, course, disabled }) => {
  const [show, changeShow] = useState(false)

  const openModal = () => !disabled && changeShow(true)
  const closeModal = () => changeShow(false)

  return (
    <>
      <ModalEvent onClick={openModal}>{children}</ModalEvent>
      <Modal visible={show} onClose={closeModal} title='Información del Curso'>
        <CourseInfo onSuccess={closeModal} course={course} />
      </Modal>
    </>
  )
}
