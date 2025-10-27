import moment from 'moment'

import {
  useStorage,
  useSession,
  useLeads,
  useSale,
  useDeals,
  usePipe
} from '../../hooks'
import { Alert, Spin } from '../base'
import { Orders } from './orders'

import {
  SaleFormOrder,
  SaleFormOrderHeader,
  SaleFormOrderTitle,
  SaleFormStyled,
  SaleFormActions,
  SaleFormAdd,
  SaleFormActionBtn,
  SaleFormActionRedBtn,
  SaleFormActionWhiteBtn,
  SaleFormDetailList,
  SaleFormDetailTotal,
  SaleFormDetailTotalName,
  SaleFormDetailTotalAmount,
  SaleFormListItem,
  SaleFormListItemTitle,
  SaleFormListItemPrice,
  SaleFormListItemCourse,
  SaleFormListItemValue
} from './styles'

import { FormBody, FormFooter } from '../base/form/styles'
import { useState, useEffect } from 'react'

const getAmountCoursesDeal = deleteAgreement => {
  let amount = 0
  const { deal } = useDeals()
  const { students = [] } = deleteAgreement

  students.forEach(item => {
    item.courses.forEach(course => {
      amount += course.price
    })
  })

  return amount
}

const getDefaultDataSale = (sale, loggedUser, user, deal) => {
  if (sale) {
    return JSON.parse(JSON.stringify(sale))
  }

  const amount = getAmountCoursesDeal(deal)

  const data = {
    user: {
      names: user.names,
      ref: user._id
    },
    assigned: loggedUser && {
      username: loggedUser.username,
      ref: loggedUser._id
    },
    name: 'Venta del ' + moment().format('DD/MM/YYYY'),
    deal,
    currency: 'pen',
    amount: amount,
    students: deal.students,
    money: deal ? deal.money : '',
    orders: [
      {
        status: 'Por Pagar',
        quotaNumber: 1,
        key: 1,
        course: undefined,
        student: undefined,
        assigned: loggedUser && {
          username: loggedUser.username,
          ref: loggedUser._id
        },
        money: deal ? deal.money : '',
        voucher: undefined,
        chargeDate: moment().format('YYYY-MM-DD')
      }
    ]
  }

  return data
}

export const SaleForm = ({ sale, onSuccess }) => {
  const { loggedUser } = useSession()
  const { user } = useLeads()
  const { deal } = useDeals()

  const data = getDefaultDataSale(sale, loggedUser, user, deal)
  const { storage, setItem, cleanStorage } = useStorage(data)
  const { create, update, reset, loading, error } = useSale(user._id)

  const [disabled, setDisabled] = useState(false)
  const orders = storage.orders
  const amount = getAmountCoursesDeal(deal)
  const students = deal && deal.students

  const handleSubmit = async () => {
    setDisabled(true)
    let resp
    if (!sale) {
      resp = await create(storage)
    } else {
      resp = await update(sale._id, storage, user._id, false)
    }
    if (resp.success) {
      cleanStorage()
      onSuccess && onSuccess()
      setDisabled(false)
    } else {
      setDisabled(false)
    }
  }

  const handleUndo = async () => {
    setDisabled(true)
    let resp
    if (!sale) {
      resp = await reset(storage)
    }

    if (resp.success) {
      cleanStorage()
      onSuccess && onSuccess()
      setDisabled(false)
    } else {
      setDisabled(false)
    }
  }

  const isUpdate =
  !storage.status ||
  storage.status === 'Pendiente' ||
  storage.status === 'Pagando'

  return (
    <>
      <FormBody>
        <SaleFormOrder>
          <SaleFormOrderHeader>
            <SaleFormOrderTitle>Detalle de la Venta</SaleFormOrderTitle>
          </SaleFormOrderHeader>
          <SaleFormDetailList>
            {
              deal && deal.students && deal.students.map((student, idx) => (
                <SaleFormListItem key={idx + 100}>
                  <SaleFormListItemTitle>{student.student && student.student.ref ? student.student.ref.firstName + ' ' + student.student.ref.lastName : student.student.names}</SaleFormListItemTitle>
                  {
                    student.courses && student.courses.map((course, cdx) => (
                      <SaleFormListItemPrice key={cdx + 200}>
                        <SaleFormListItemCourse>1 x {course.name}</SaleFormListItemCourse>
                        <SaleFormListItemValue>{deal && deal.money.symbol} {course.price}.00 {deal && deal.money.code}</SaleFormListItemValue>
                      </SaleFormListItemPrice>
                    ))
                  }
                </SaleFormListItem>
              ))
            }
            <SaleFormDetailTotal>
              <SaleFormListItemTitle>Total:</SaleFormListItemTitle>
              <SaleFormListItemTitle>
                {deal && deal.money.symbol + amount + '.00'} {deal && deal.money.code}
              </SaleFormListItemTitle>
            </SaleFormDetailTotal>
          </SaleFormDetailList>
        </SaleFormOrder>

        <SaleFormStyled>
          <Orders
            onSuccess={onSuccess}
            orders={orders}
            students={students}
            sale={sale && sale._id}
            inn={sale || data}
            onChange={orders => setItem('orders', orders)}
            amount={amount}
            loggedUser={loggedUser}
            user={user}
          >
            {({ handleAdd }) => {
              return (
                <>
                  {error && <Alert type='error'>{error}</Alert>}

                  <SaleFormActions>
                    {isUpdate && (
                      <SaleFormAdd onClick={handleAdd}>
                        Añadir Orden
                      </SaleFormAdd>
                    )}
                  </SaleFormActions>
                </>
              )
            }}
          </Orders>
        </SaleFormStyled>
      </FormBody>
      <FormFooter>
        {sale
          ? <SaleFormActionWhiteBtn onClick={onSuccess}>
            Cancelar
          </SaleFormActionWhiteBtn>
          : <SaleFormActionRedBtn onClick={handleUndo}>
            Deshacer
          </SaleFormActionRedBtn>
        }
        <SaleFormActionBtn
          disabled={disabled}
          onClick={handleSubmit}
        >
          {disabled && <Spin isCenter={false} />}{''}
          {sale ? 'Actualizar ' : 'Crear'} Venta
        </SaleFormActionBtn>
      </FormFooter>
    </>
  )
}
