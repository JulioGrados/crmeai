import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getEmails, addEmail, addOrEditEmail, reloadList } from '../redux/reducers/email'

import { payloadToData } from 'utils/functions/email'
import { socket } from '../lib/socket'

export const useEmail = userId => {
  const { list, loading, error } = useSelector(state => state.email)
  const dispatch = useDispatch()
  useEffect(() => {
    const user = list.find(item => item.user === userId)
    
    if (!user || (userId && user.emails.length === 0)) {
      dispatch(
        getEmails(
          {
            query: {
              'linked.ref': userId
            }
          },
          { userId }
        )
      )
      socket.on('email', email => {
        dispatch(addOrEditEmail(email))
      })
    }
  }, [userId])

  const create = data => {
    return dispatch(addEmail(data, { userId }))
  }

  const removeLocal = (userId) => {
    return dispatch(reloadList(userId))
  }

  const user = list.find(item => item.user === userId)
  const emails = user
    ? user.emails.map(item => ({
        ...payloadToData(item),
        name: item.preheader
          ? ` [Enviado] ` + item.preheader 
          : `[Enviado] Email de Información`,
        type: 'email',
        isCompleted: true
      }))
    : []

  return { emails, loading, create, removeLocal, error }
}
