import { Modal } from '../base'
import { useCharges } from '../../hooks'
import { ChargeForm } from './chargeForm'

export const ChargeModalDispatch = () => {
  const { showModal, current, setStatusModal } = useCharges()

  const closeModal = () => {
    setStatusModal(false)
  }

  return (
    <Modal
      visible={showModal}
      onClose={closeModal}
      title={current ? current.name : 'Programar Nueva Llamada'}
    >
      <ChargeForm onSuccess={closeModal} call={current} />
    </Modal>
  )
}
