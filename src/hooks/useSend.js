import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getSends,
  editSend,
  addSend,
  deleteSend,
  reloadState
} from '../redux/reducers/send'

import { payloadToData } from 'utils/functions/certificate'

export const useSends = ({ username } = {}) => {
  const {
    list,
    loading,
    error,
    current,
    loaded
  } = useSelector(state => state.send)
  const dispatch = useDispatch()
  useEffect(() => {
    if (loading === false && username) {
      console.log(username)
      dispatch(
        getSends(
          {
            query: { 'assigned.username': username },
            limit: 20
          }
        )
      )
    }
  }, [username])

  const update = async (id, data) => {
    return dispatch(editSend(id, { ...data }))
  }

  const create = async data => {
    return dispatch(addSend({ ...data }))
  }

  const remove = async id => {
    return dispatch(deleteSend(id))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const sends = list

  return {
    sends,
    loading,
    update,
    create,
    error,
    current,
    remove,
    loaded,
    reload
  }
}
