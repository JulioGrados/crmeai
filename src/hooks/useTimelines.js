import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getTimelines,
  addTimeline,
  addOrEditTimeline,
  reloadList
} from '../redux/reducers/timeline'

import { payloadToData } from 'utils/functions/timeline'
import { socket } from '../lib/socket'

export const useTimeline = dealId => {
  const { list, loading, error } = useSelector(state => state.timeline)
  const dispatch = useDispatch()
  useEffect(() => {
    const deal = list.find(item => item.deal === dealId)
    if (!deal || (dealId && deal.timelines.length === 0)) {
      dispatch(
        getTimelines(
          {
            query: {
              deal: dealId
            }
          },
          { dealId }
        )
      )
      socket.on('timeline', timeline => {
        dispatch(addOrEditTimeline(timeline))
      })
    }
  }, [dealId])

  const create = data => {
    return dispatch(addTimeline(data, { dealId }))
  }

  const removeLocal = (dealId) => {
    return dispatch(reloadList(dealId))
  }

  const deal = list.find(item => item.deal === dealId)
  const timelines = deal
    ? deal.timelines.map(item => ({
      ...payloadToData(item),
      type: 'timeline',
      isCompleted: true
    }))
    : []

  return { timelines, loading, create, removeLocal, error }
}
