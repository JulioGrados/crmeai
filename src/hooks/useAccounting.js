import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getAccounting,
  editDeal,
  addDeal,
  addCurrent,
  reloadState,
  addOrEditDeal,
  moveLead,
  enrolDeal
} from '../redux/reducers/deal'

import { socket } from '../lib/socket'

export const useAccounting = ({ isList = false, isSocket = false } = {}) => {
  const { list, loading, error, current } = useSelector(state => state.deal)
  const dispatch = useDispatch()

  useEffect(() => {
    if (isList && loading === false) {
      const params = {
        query: {
          statusPayment: 'Abierto'
        },
        select:
          'client students startDate progress progressPayment statusActivity status statusPayment createdAt',
        sort: 'startDate',
        populate: {
          path: 'client',
          select: 'names firstName lastName email mobile dni country city extras document'
        }
      }
      dispatch(getAccounting(params))
    }
    if (isSocket) {
      socket.on('accounting', deal => {
        dispatch(addOrEditDeal(deal))
      })
    }
    reload()
  }, [])

  const setCurrent = deal => {
    return dispatch(addCurrent(deal))
  }

  const update = async (id, data) => {
    return dispatch(editDeal(id, data))
  }

  const create = async data => {
    return dispatch(addDeal(data))
  }

  const enrol = async data => {
    return dispatch(enrolDeal(data))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const move = async (source, index, destination, newIndex) => {
    return dispatch(moveLead(source, index, destination, newIndex))
  }

  const deals = []

  list.forEach(element => {
    element.deals.forEach(deal => {
      if (deals.findIndex(i => i._id === deal._id) === -1) {
        deals.push(deal)
      }
    })
    // deals = [...deals, ...element.deals]
  })

  return {
    list,
    loading,
    update,
    create,
    error,
    current,
    deal: current,
    setCurrent,
    reload,
    move,
    deals,
    enrol
  }
}
