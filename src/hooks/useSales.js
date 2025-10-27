import moment from 'moment'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getSales,
  editSale,
  editLocalSale,
  addSale,
  reloadState,
  reloadList,
  resetSale
} from '../redux/reducers/sale'

import { addOrUpdate } from '../redux/reducers/voucher'

import { payloadToData } from 'utils/functions/sale'

export const useSale = userId => {
  const { list, loading, error, current } = useSelector(state => state.sale)
  const dispatch = useDispatch()
  useEffect(() => {
    const user = list.find(item => item.user === userId)
    if (!user || (userId && user.sales.length === 0)) {
      dispatch(
        getSales(
          {
            query: {
              'user.ref': userId
            },
            populate: ['orders', 'user.ref']
          },
          { userId }
        )
      )
    }
  }, [userId])

  const update = async (id, data, userId, exist) => {
    let resp
    if (exist) {
      resp = dispatch(editLocalSale(data, userId))
    } else {
      resp = dispatch(editSale(id, data, { userId }))
    }
    return resp
  }

  const create = async data => {
    return await dispatch(addSale(data, { userId }))
  }

  const reset = async data => {
    return await dispatch(resetSale(data))
  }

  const reload = async () => {
    return await dispatch(reloadState())
  }

  const removeLocal = (userId) => {
    return dispatch(reloadList(userId))
  }

  const user = list.find(item => item.user === userId)
  // console.log('user', user)
  const sales = user
    ? user.sales.map(item => ({
      ...payloadToData(item),
      name: item.annular ? `[Anulada] Venta del ${moment(item.dateOfSale).add(5, 'hours').format('DD/MM/YYYY')}` : `Venta del ${moment(item.dateOfSale).add(5, 'hours').format('DD/MM/YYYY')}`,
      type: 'sale',
      isCompleted: true
    }))
    : ''

  return {
    sales,
    loading,
    error,
    current,
    update,
    create,
    reset,
    reload,
    removeLocal
  }
}
