import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getCalls,
  editCall,
  addCall,
  addOrEditCall,
  reloadState,
  reloadList,
  changeStatusModal
} from '../redux/reducers/call'

import { payloadToData } from 'utils/functions/call'
import { socket } from '../lib/socket'

export const useCalls = ({ dealId, isList = false } = {}) => {
  const { list, loading, error, current, showModal } = useSelector(
    state => state.call
  )
  const dispatch = useDispatch()

  useEffect(() => {
    if (isList && dealId) {
      const deal = list.find(item => item.deal === dealId)
      if (!deal || (dealId && deal.calls.length === 0)) {
        const params = {
          query: {
            deal: dealId
          }
        }
        dispatch(getCalls(params, { dealId }))
        socket.on('call', call => {
          dispatch(addOrEditCall(call))
        })
      }
    }
  }, [dealId])

  const update = async (id, data) => {
    return dispatch(editCall(id, data, { dealId }))
  }

  const create = async data => {
    return dispatch(addCall(data, { dealId }))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const setStatusModal = async (status, call) => {
    return dispatch(changeStatusModal(status, call))
  }

  const removeLocal = (dealId) => {
    return dispatch(reloadList(dealId))
  }

  const deal = list.find(item => item.deal === dealId)
  
  const calls = deal
    ? deal.calls.map(item => ({
      ...payloadToData(item),
      name: item.cdrid ? 
      (item.callService ?
      `${item.name}  [${item.callService.substring(0, 1)} - ${item.cdrid} ${item.record ?  '- ' + item.record : '' } ]`
      :
      `${item.name}  [ ${item.cdrid} ${item.record ?  '- ' + item.record : '' } ]`)
      : `${item.name}  ${item.record ?  ('- ' + item.record) : ''}` ,
      type: 'call'
    }))
    : []

  return {
    calls,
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
