import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  getOrders,
  getOrder,
  editOrder,
  addOrder,
  deleteOrder,
  reloadState
} from '../redux/reducers/order'

import { useSession } from './useSession'
import { payloadToData } from 'utils/functions/order'

export const useOrders = () => {
  const { list, loading, error, current } = useSelector(state => state.order)
  const dispatch = useDispatch()

  const { user } = useSession()
  useEffect(() => {
    if (list.length === 0 && loading === false) {
      const date = new Date()
      const end = date.setDate(date.getDate() + 2)
      const start = date.setDate(date.getDate() - 60)

      const params = {
        query: {
          status: { $in: ['Pagada', 'Usada', 'Cancelada'] },
          'assigned.ref': user._id,
          createdAt: { $gte: new Date(start).toISOString(), $lte: new Date(end).toISOString() }
        },
        sort: '-createdAt',
        populate: ['student.ref', 'course.ref', 'receipt.ref', 'voucher.ref']
      }

      dispatch(getOrders(params))
    }
  }, [])

  const update = async (id, data) => {
    return dispatch(editOrder(id, data))
  }

  const create = async data => {
    return dispatch(addOrder(data))
  }

  const detail = async (id, params) => {
    return dispatch(getOrder(id, params))
  }

  const remove = async id => {
    return dispatch(deleteOrder(id))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }
  // console.log('list', list)
  const orders = list.map(item => payloadToData(item)).sort(function (a, b) {
    return new Date(b.voucherDate) - new Date(a.voucherDate)
  })

  return {
    orders,
    list,
    loading,
    update,
    create,
    detail,
    error,
    current,
    remove,
    reload
  }
}
