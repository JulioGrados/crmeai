import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getEnrols, addEnrol, addOrEditEnrol, reloadList } from '../redux/reducers/enrol'

import { payloadToData } from 'utils/functions/enrol'
import { socket } from '../lib/socket'

export const useEnrols = userId => {
  const { list, loading, error } = useSelector(state => state.enrol)
  const dispatch = useDispatch()
  useEffect(() => {
    const user = list.find(item => item.user === userId)

    if (!user || (userId && user.enrols.length === 0)) {
      dispatch(
        getEnrols(
          {
            query: {
              'linked.ref': userId
            },
            populate: ['linked.ref', 'course.ref']
          },
          { userId }
        )
      )
      socket.on('enrol', enrol => {
        dispatch(addOrEditEnrol(enrol))
      })
    }
  }, [userId])

  const create = data => {
    return dispatch(addEnrol(data, { userId }))
  }

  const removeLocal = (userId) => {
    return dispatch(reloadList(userId))
  }

  const user = list.find(item => item.user === userId)
  const enrols = user
    ? user.enrols.map(item => ({
      ...payloadToData(item),
      type: 'enrol',
      isCompleted: true
    }))
    : []
  return { enrols, loading, create, removeLocal, error }
}
