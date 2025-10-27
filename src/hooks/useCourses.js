import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getCourses } from '../redux/reducers/course'
import { useSession } from './useSession'
export const useCourses = ({ asessor } = {}) => {
  const { list, loading } = useSelector(state => state.course)
  const dispatch = useDispatch()
  const { loggedUser } = useSession()
  let courseAsessor = []
  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getCourses({
        query: { isHidden: false },
        sort: 'name'
      }))
    }
  }, [])
  if (asessor) {
    courseAsessor = list.filter(
      item =>
        loggedUser.sellCourses.findIndex(course => course.ref === item._id) !==
        -1
    )
  }

  return { list, loading, courseAsessor }
}
