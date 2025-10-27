import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getDeals,
  getDealsGeneral,
  editDeal,
  winnerDeal,
  addDeal,
  addCurrent,
  reloadState,
  addOrEditDeal,
  moveLead,
  enrolDeal,
  editDealCourse
} from '../redux/reducers/deal'

import { useSession } from './useSession'
import { socket } from '../lib/socket'
import { usePipe } from './usePipe'

import { payloadToData } from 'utils/functions/deal'

export const useDeals = ({ isList = false, isSocket = false, todo = false } = {}) => {
  const { pipe } = usePipe()
  const { list, general, loading, error, current } = useSelector(state => state.deal)
  const dispatch = useDispatch()
  const { user } = useSession()
  useEffect(() => {
    if (isList && loading === false) {
      const params = {}
      if (user.roles.includes('Asesor') && pipe !== 'accounting') {
        params.userId = user._id
      }
      dispatch(getDeals(params))
    }
    if (todo) {
      const params = {
        query: {
          status: 'Abierto'
        },
        select:
          'client students startDate progress progressPayment statusActivity status createdAt assessor',
        sort: 'startDate',
        populate: {
          path: 'client',
          select: 'names firstName lastName email mobile dni country city extras document academicPrincipal academicLevel'
        }
      }
      dispatch(getDealsGeneral(params))
    }
    if (isSocket) {
      socket.on('deal', deal => {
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

  const course = async (id, data) => {
    return dispatch(editDealCourse(id, data))
  }

  const winner = async (id, data) => {
    return dispatch(winnerDeal(id, data))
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
    course,
    winner,
    create,
    error,
    current,
    deal: current,
    setCurrent,
    reload,
    move,
    deals,
    enrol,
    general: general.map(item => payloadToData(item))
  }
}
