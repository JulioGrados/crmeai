import { Modal } from '../base'
import { CallForm } from './callForm'
import { useCalls } from '../../hooks'

export const CallModalDispatch = () => {
  const { showModal, current, setStatusModal } = useCalls()

  const closeModal = () => {
    setStatusModal(false)
  }

  return (
    <Modal
      visible={showModal}
      onClose={closeModal}
      title={current ? current.name : 'Programar Nueva Llamada'}
    >
      <CallForm onSuccess={closeModal} call={current} />
    </Modal>
  )
}
