import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getAssessors,
  editUser,
  editUserStage,
  addUser,
  reloadState
} from '../redux/reducers/user'

import { payloadToData } from 'utils/functions/user'

export const useAssessor = () => {
  const { assessors, loading, error, current } = useSelector(
    state => state.user
  )
  const dispatch = useDispatch()
  useEffect(() => {
    if (assessors.length === 0) {
      const params = {
        query: {
          roles: { $in: ['Asesor', 'Administrador'] }
        },
        select: 'firstName lastName email mobile username stage'
      }
      dispatch(getAssessors(params))
    }
    reload()
  }, [])

  const update = async (id, data) => {
    return dispatch(editUser(id, data))
  }

  const updateStage = async (id, data) => {
    assessors.forEach(element => {
      if (element._id === id) {
        element.stage = data.stage
      }
    })
    return dispatch(editUserStage(id, data))
  }

  const create = async data => {
    return dispatch(addUser(data))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }
  return {
    assessors: assessors.map(item => payloadToData(item)),
    current,
    loading,
    update,
    updateStage,
    create,
    error,
    reload
  }
}
