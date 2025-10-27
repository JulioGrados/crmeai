import moment from 'moment'
import { IconCallCenter } from '../icons'
import {
  useSession,
  useLeads,
  useSale,
  useReceipt,
  useDeals
} from '../../hooks'
import { Alert, Spin } from '../base'

import {
  ReceiptHeader,
  ReceiptTitle,
  ReceiptSale,
  ReceiptAdd,
  ReceiptBody
} from './styles'

import {
  SaleFormDetailList,
  SaleFormListItem,
  SaleFormListItemTitle,
  SaleFormListItemPrice,
  SaleFormListItemCourse,
  SaleFormListItemValue,
  SaleFormDetailTotal
} from '../sales/styles'
import { useEffect, useState } from 'react'

export const Detail = ({ sale, handleAdd }) => {
  const { deal } = useDeals()
  const { receipts } = deal && useReceipt(deal._id)
  const [tickets, setTickets] = useState([])
  const { orders } = sale

  // useEffect(() => {
  //   if (receipts) {
  //     const options = receipts.map(item => item.sale && item.sale.toString() === sale._id.toString())
  //     setTickets(options)
  //   }
  // }, [receipts])

  const getAmount = (values) => {
    let amount = 0
    values.forEach(element => {
      amount = amount + element.amount
    })
    return amount
  }

  console.log('orders', orders)

  return (
    <>
      <ReceiptBody>
        <ReceiptHeader>
          <ReceiptTitle>Detalles de la venta</ReceiptTitle>
        </ReceiptHeader>
        <ReceiptSale>
          <SaleFormDetailList>
            {orders.map((order, idx) => (
              <SaleFormListItem key={idx}>
                <SaleFormListItemTitle>{order.student && order.student.names}</SaleFormListItemTitle>
                <SaleFormListItemPrice>
                  <SaleFormListItemCourse>1 x {order.course.name}</SaleFormListItemCourse>
                  <SaleFormListItemValue>S/ {order.amount}.00</SaleFormListItemValue>
                </SaleFormListItemPrice>
              </SaleFormListItem>
            ))}
            <SaleFormDetailTotal>
              <SaleFormListItemTitle>Total:</SaleFormListItemTitle>
              <SaleFormListItemTitle>
                {'S/.' + getAmount(orders) + '.00'}
              </SaleFormListItemTitle>
            </SaleFormDetailTotal>
          </SaleFormDetailList>
        </ReceiptSale>
        <ReceiptHeader>
          <ReceiptTitle>Comprobantes de la venta</ReceiptTitle>
          <ReceiptAdd onClick={() => handleAdd(sale)}>Nuevo recibo</ReceiptAdd>
        </ReceiptHeader>
      </ReceiptBody>
    </>
  )
}
