import { FormItem } from '../base'
import { MEDIA_PATH } from 'utils/files/path'
import {
  OrderItem,
  OrderItemTitle,
  OrderItemCol3,
  OrdenItemList,
  OrderInfoValue,
  OrderInfoValueMin
} from './styles'

export const OrderInfo = ({ order }) => {
  console.log('order', order)
  return (
    <>
      <OrderItem>
        <OrderItemTitle>Datos de la Orden:</OrderItemTitle>
        <OrdenItemList>
          <OrderItemCol3>
            <FormItem label='Usuario'>
              <OrderInfoValue>{order.student && order.student.ref ? order.student.ref.firstName + ' ' + order.student.ref.lastName : order.student.names}</OrderInfoValue>
            </FormItem>
          </OrderItemCol3>
          <OrderItemCol3>
            <FormItem label='Curso'>
              <OrderInfoValue>{order.course && order.course.ref ? order.course.ref.name : order.course.name}</OrderInfoValue>
              {
                order.course && order.course.agreement &&
                <OrderInfoValueMin>
                  - {order.course.agreement.institution}
                </OrderInfoValueMin>
              }
            </FormItem>
          </OrderItemCol3>
          <OrderItemCol3>
            <FormItem label='Monto'>
              <OrderInfoValue>{order.amount}</OrderInfoValue>
            </FormItem>
          </OrderItemCol3>
        </OrdenItemList>
      </OrderItem>
      <OrderItem>
      <OrderItemTitle>Voucher:</OrderItemTitle>
      <OrdenItemList>
        <OrderItemCol3>
          <FormItem label='Código'>
            <OrderInfoValue>{order.voucher && order.voucher.ref ? order.voucher.ref.code : order.voucher.code}</OrderInfoValue>
          </FormItem>
        </OrderItemCol3>
        <OrderItemCol3>
          <FormItem label='Banco'>
            <OrderInfoValue>{order.voucher && order.voucher.bank && order.voucher.bank.name}</OrderInfoValue>
          </FormItem>
        </OrderItemCol3>
        <OrderItemCol3>
          <FormItem label='Url'>
            <OrderInfoValue>
              {order.voucher && order.voucher.ref && order.voucher.ref.image ? <a href={ MEDIA_PATH + order.voucher.ref.image } target='_blank'>Mostrar imagen</a> : 'No tiene'}
            </OrderInfoValue>
              {
                order.voucher && order.voucher.ref && order.voucher.ref && order.voucher.ref.extras && (
                  order.voucher.ref.extras.map((extra, index) => (
                    <OrderInfoValue>
                      <a href={MEDIA_PATH + extra} target='_blank'>Mostrar extra { index }</a>
                    </OrderInfoValue>
                  ))
                )
              }

          </FormItem>
        </OrderItemCol3>
      </OrdenItemList>
    </OrderItem>
    </>
  )
}
