import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getNotifications,
  editNotification,
  addNotification,
  reloadState,
  addOrEditNotification
} from '../redux/reducers/notification'

import { useSession } from './useSession'
import { socket } from '../lib/socket'

export const useNotifications = () => {
  const { list, loading, error } = useSelector(state => state.notification)
  const dispatch = useDispatch()
  const { user } = useSession()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      const params = {
        query: {
          assigned: user._id
        }
      }
      dispatch(getNotifications(params))
      socket.on('notification', notification => {
        dispatch(addOrEditNotification(notification))
      })
    }
    reload()
  }, [])

  const update = async (id, data) => {
    return dispatch(editNotification(id, data))
  }

  const create = async data => {
    return dispatch(addNotification(data))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  return {
    list,
    loading,
    update,
    create,
    error,
    reload
  }
}
