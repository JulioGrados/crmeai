import { Modal } from '../base'
import { useEffect, useState } from 'react'

import { Bill } from './bill'

import { ModalEvent } from './styles'
import { useLeads, useSale } from '../../hooks'

export const ReceiptEdit = ({ children, event, menu, disabled, dialog }) => {
  const [show, changeShow] = useState(false)
  const { user } = useLeads()
  const { sales } = useSale(user._id)
  const [sale, setSale] = useState()

  useEffect(() => {
    if (event) {
      const search = sales.find(item => (
        item._id.toString() === event.sale.toString()
      ))
      search && setSale(search)
    }
  }, [event])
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
      <Modal visible={show} onClose={closeModal} title='Recibos'>
        <Bill onSuccess={closeModal} receipt={event} sale={sale} orders={event && event.orders} />
      </Modal>
    </>
  )
}
