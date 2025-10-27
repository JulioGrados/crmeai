import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getUsers,
  editUser,
  addUser,
  addCurrent,
  reloadState,
  addOrEditUser,
  moveLead,
  addDeal,
  addorupdateDeal,
  addStudent
} from '../redux/reducers/user'

import { useSession } from './useSession'
import { socket } from '../lib/socket'

export const useLeads = ({ isList = false, isSocket = false } = {}) => {
  const { list, loading, error, current } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const { user } = useSession()

  useEffect(() => {
    if (list.length === 0 && loading === false && isList) {
      const params = {
        query: {
          isComplete: { $ne: true },
          statusProgress: { $exists: true }
        },
        select: 'firstName lastName names email mobile createdAt country dni document firstNameCert lastNameCert beforeName academicPrincipal academicLevel'
      }
      if (user.roles.includes('Asesor')) {
        params.query['assessor.ref'] = user._id
      }
      dispatch(getUsers(params))
    }
    if (isSocket) {
      socket.on('lead', lead => {
        dispatch(addOrEditUser(lead))
      })
    }
    reload()
  }, [])

  const setCurrent = user => {
    return dispatch(addCurrent(user))
  }

  const update = async (id, data) => {
    return dispatch(editUser(id, data))
  }

  const create = async data => {
    return dispatch(addUser(data))
  }

  const student = async data => {
    return dispatch(addStudent(data))
  }

  const deal = async data => {
    return dispatch(addDeal(data))
  }

  const addorupdate = async data => {
    return dispatch(addorupdateDeal(data))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const move = async (source, index, destination, newIndex) => {
    return dispatch(moveLead(source, index, destination, newIndex))
  }

  let leads = []
  list.forEach(element => {
    leads = [...leads, ...element.leads]
  })

  return {
    list,
    loading,
    update,
    create,
    error,
    current,
    user: current,
    lead: current,
    setCurrent,
    reload,
    move,
    leads,
    deal,
    addorupdate,
    student
  }
}
