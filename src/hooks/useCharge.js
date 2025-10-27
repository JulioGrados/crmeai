import moment from 'moment'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getCharges,
  editCharge,
  addCharge,
  addOrEditCharge,
  reloadState,
  reloadList,
  changeStatusModal
} from '../redux/reducers/charge'

import { payloadToData } from 'utils/functions/charge'
import { socket } from '../lib/socket'

export const useCharges = ({ dealId, isList = false } = {}) => {
  const { list, loading, error, current, showModal } = useSelector(
    state => state.charge
  )
  const dispatch = useDispatch()
  
  useEffect(() => {
    if (isList && dealId) {
      const deal = list.find(item => item.deal === dealId)
      if (!deal || (dealId && deal.charges.length === 0)) {
        const params = {
          query: {
            deal: dealId
          },
          populate: ['linked.ref']
        }
        dispatch(getCharges(params, { dealId }))
        socket.on('charge', charge => {
          console.log('charge', charge)
          dispatch(addOrEditCharge(charge))
        })
      }
    }
  }, [dealId])

  const update = async (id, data) => {
    return dispatch(editCharge(id, data, { dealId }))
  }

  const create = async data => {
    return dispatch(addCharge(data, { dealId }))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const setStatusModal = async (status, charge) => {
    return dispatch(changeStatusModal(status, charge))
  }

  const removeLocal = (dealId) => {
    return dispatch(reloadList(dealId))
  }

  const deal = list.find(item => item.deal === dealId)
  const charges = deal
    ? deal.charges.map(item => ({
      ...payloadToData(item),
      name: `[${item.statusPayment}] Referencia #${item.reference}`,
      type: 'charge'
    }))
    : []

  return {
    charges,
    showModal,
    loading,
    update,
    create,
    error,
    current,
    reload,
    setStatusModal,
    removeLocal
  }
}
