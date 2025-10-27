import moment from 'moment'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { payloadToData } from 'utils/functions/receipt'
import {
  getReceipts,
  editReceipt,
  addReceipt,
  addFacture,
  sendReceipt,
  deleteReceipt,
  reloadState
} from '../redux/reducers/receipt'

export const useReceipt = ({dealId}) => {
  const { list, loading, error, current } = useSelector(state => state.receipt)
  const dispatch = useDispatch()

  useEffect(() => {
    if (dealId) {
      const deal = list.find(item => item.deal === dealId)
      if (!deal || (dealId && deal.receipts.length === 0)) {
        dispatch(getReceipts(
          {
            query: {
              deal: dealId
            },
            populate: ['orders']
          },
          { dealId }
        ))
      }
    }
  }, [dealId])

  const update = async (id, data) => {
    return dispatch(editReceipt(id, data, { dealId }))
  }

  const create = async data => {
    return dispatch(addReceipt(data, { dealId }))
  }

  const facture = async (id, data) => {
    return dispatch(addFacture(id, data, { dealId }))
  }

  const send = async data => {
    return dispatch(sendReceipt(data, { dealId }))
  }

  const remove = async id => {
    return dispatch(deleteReceipt(id))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }
  // console.log('list', list)
  const deal = list.find(item => item.deal === dealId)
  const receipts = deal
    ? deal.receipts.map(item => ({
      ...payloadToData(item),
      name: `[${item.status}] Recibo del ${moment(item.date).add(5, 'hour').format('DD/MM/YYYY')}`,
      type: 'receipt'
    }))
    : []

  return {
    list,
    receipts,
    loading,
    update,
    create,
    facture,
    send,
    error,
    current,
    remove,
    reload
  }
}
