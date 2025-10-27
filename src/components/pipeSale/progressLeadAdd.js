import { useState } from 'react'
import { ProgressPlus, ProgressButtonPlus } from './styles'

import { AddLead } from '../../containers'
import { Modal } from '../base'

export const ProgressLeadAdd = props => {
  const [show, setShow] = useState(false)

  const handleClose = () => setShow(false)

  return (
    <ProgressButtonPlus>
      <ProgressPlus onClick={() => setShow(true)}>+</ProgressPlus>
      <Modal title='Agregar Prospecto' visible={show} onClose={handleClose}>
        <AddLead onSuccess={handleClose} progress={props} />
      </Modal>
    </ProgressButtonPlus>
  )
}
