import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getProgresses } from '../redux/reducers/progress'

export const useProgress = ({ pipe } = {}) => {
  const { list, loading } = useSelector(state => state.progress)
  const dispatch = useDispatch()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getProgresses({ sort: 'order' }))
    }
  }, [pipe])

  const progresses = list.filter(item => {
    return item.pipes.findIndex(pipeItem => pipeItem === pipe) !== -1
  })

  return { progresses, listProgress: list, list, loading }
}
