import { useState } from 'react'
import { OrderForm } from './orderForm'
import { OrderInfo } from './orderInfo'
import { Payment } from './Payment'
import { Alert } from '../base'

import {
  OrderStyled,
  OrderTitle,
  OrderHeader,
  OrderHeaderActions,
  OrderHeaderActionBtn,
  OrderHeaderActionBtnSave
} from './styles'

export const Order = ({ onChange, order, students, sale, inn, onDelete, onSave, onUpdate, onSuccess, error }) => {
  const [showVoucher, changeShowVoucher] = useState(false)

  const handleChange = data => {
    onChange(order.quotaNumber, data)
  }

  const isUpdated = order.status === 'Por Pagar'
  const isPaid = order.status === 'Pagada' || order.status === 'Usada' || order.status === 'Cancelada'
  const isCompleted = order.isCompleted || false
  const isSale = inn.status === 'Pagando' || false
  // console.log('order', order)
  return (
    <div>
      <OrderStyled>
        <OrderHeader>
          <OrderTitle>Orden: {order.quotaNumber}</OrderTitle>
          <OrderHeaderActions>
            {isUpdated && !isSale && (
              <OrderHeaderActionBtn onClick={() => onDelete(order.quotaNumber)}>
                Eliminar
              </OrderHeaderActionBtn>
            )}

            {isUpdated && !isCompleted && (
              <OrderHeaderActionBtnSave
                onClick={() => onSave(order.quotaNumber)}
              >
                Guardar
              </OrderHeaderActionBtnSave>
            )}

            {isUpdated && isCompleted && (
              <OrderHeaderActionBtnSave
                onClick={() => onUpdate(order.quotaNumber)}
              >
                Actualizar
              </OrderHeaderActionBtnSave>
            )}
          </OrderHeaderActions>
        </OrderHeader>

        {isUpdated && (
          <>
            <OrderForm
              order={order}
              students={students}
              onChange={handleChange}
              disabled={!isUpdated}
            />
            <Payment
              onSuccess={onSuccess}
              order={order}
              sale={sale}
              onChange={handleChange}
              show={showVoucher}
              changeShow={changeShowVoucher}
              disabled={!isUpdated}
              isPaid={isPaid}
            />
          </>
        )}
        { isPaid && isCompleted && (
          <OrderInfo order={order} />
        )}
      </OrderStyled>
      { error && <Alert type='error'>{error}</Alert> }
    </div>
  )
}
