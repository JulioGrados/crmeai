import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getWhatsapps, addWhatsapp } from '../redux/reducers/whatsapp'

import { payloadToData } from 'utils/functions/whatsapp'

export const useWhatsapp = userId => {
  const { list, loading, error } = useSelector(state => state.whatsapp)
  const dispatch = useDispatch()
  useEffect(() => {
    const user = list.find(item => item.user === userId)
    if (!user || (userId && user.whatsapps.length === 0)) {
      dispatch(
        getWhatsapps(
          {
            query: {
              'linked.ref': userId
            }
          },
          { userId }
        )
      )
    }
  }, [userId])

  const create = data => {
    return dispatch(addWhatsapp(data, { userId }))
  }

  const user = list.find(item => item.user === userId)
  const whatsapps = user
    ? user.whatsapps.map(item => ({
        ...payloadToData(item),
        name: `[WhatsApp] ${payloadToData(item).templateName ? payloadToData(item).templateName : ' - [ ' + item.status + ' ]'}`,
        type: 'whatsApp',
        isCompleted: true
      }))
    : []

  return { whatsapps, loading, create, error }
}
