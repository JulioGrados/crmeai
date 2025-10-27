import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getAgreements } from '../redux/reducers/agreement'

export const useAgreements = () => {
  const { list, loading } = useSelector(state => state.agreement)
  const dispatch = useDispatch()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getAgreements())
    }
  }, [])

  return { list, loading }
}
