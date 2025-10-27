import { CallModal } from '../../call/callModal'
import { WhatsappModal } from '../../whatsapps/modal'
import { EmailModal } from '../../emails/modal'
import { SaleModal } from '../../sales/modal'
import { ReceiptEdit } from '../../receipt/edit'
import { ChargeModal } from '../../charge/chargeModal'

export const OpenEdit = ({ event, children }) => {
  const Modal = getModal(event.type)

  return <Modal event={event}>{children}</Modal>
}

const getModal = type => {
  switch (type) {
    case 'call':
      return CallModal
    case 'email':
      return EmailModal
    case 'whatsApp':
      return WhatsappModal
    case 'sale':
      return SaleModal
    case 'receipt':
      return ReceiptEdit
    case 'charge':
      return ChargeModal
  }
}
