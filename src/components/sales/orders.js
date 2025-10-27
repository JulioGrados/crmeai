import moment from 'moment'
import { useDeals, useOrders } from '../../hooks'

import { Order } from './order'

export const Orders = ({
  orders = [],
  students = [],
  sale,
  inn,
  onChange,
  amount,
  loggedUser,
  user,
  onSuccess,
  children
}) => {
  const { create, remove, update, error } = useOrders()
  const { deal } = useDeals()
  let amountOrders = 0
  orders.forEach(order => (amountOrders += order.amount))

  const reorder = data => {
    data.forEach((order, idx) => (order.quotaNumber = idx + 1))
    onChange(data.slice())
  }

  const handleAdd = () => {
    orders.push({
      amount: 0,
      status: 'Por Pagar',
      assigned: loggedUser && {
        username: loggedUser.username,
        ref: loggedUser._id
      },
      money: deal ? deal.money : '',
      voucher: undefined,
      chargeDate: moment()
        .add(orders.length - 1, 'months')
        .format('YYYY-MM-DD')
    })
    reorder(orders)
  }

  const handleChange = (number, data) => {
    const index = orders.findIndex(item => {
      return item.quotaNumber === number
    })
    if (index !== -1) {
      orders[index] = data
      onChange(orders.slice())
    }
  }

  const handleDelete = async (id) => {
    const index = orders.findIndex(item => {
      return item.quotaNumber === id
    })
    if (index !== -1 && orders.length > 1) {
      const order = orders[index]
      if (order.isCompleted) {
        await remove(order._id)
      }
      orders.splice(index, 1)
      reorder(orders)
    }
  }

  const handleSave = async (id) => {
    const index = orders.findIndex(item => {
      return item.quotaNumber === id
    })
    const order = orders[index]
    const resp = await create(order)
    console.log('resp', resp)
    if (resp.success) {
      orders[index] = resp
    } else {
      orders[index] = order
    }
    onChange(orders)
  }

  const handleUpdate = async (id) => {
    const index = orders.findIndex(item => {
      return item.quotaNumber === id
    })
    const order = orders[index]
    const resp = await update(order._id, order)
    if (resp.success) {
      orders[index] = resp
    } else {
      orders[index] = order
    }
    onChange(orders)
  }

  return (
    <ul>
      {orders.map((order, idx) => (
        <div key={idx}>
          <Order
            onSuccess={onSuccess}
            order={order}
            students={students}
            sale={sale}
            inn={inn}
            onChange={handleChange}
            onDelete={handleDelete}
            onSave={handleSave}
            onUpdate={handleUpdate}
            error={error}
          />
        </div>
      ))}
      {children({ handleAdd })}
    </ul>
  )
}
