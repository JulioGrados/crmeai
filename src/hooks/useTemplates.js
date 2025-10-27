import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getTemplates,
  editTemplate,
  addTemplate,
  deleteTemplate,
  reloadState
} from '../redux/reducers/template'

export const useTemplates = type => {
  const { list, loading, error, current } = useSelector(state => state.template)
  const dispatch = useDispatch()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getTemplates())
    }
  }, [])

  const update = async (id, data) => {
    return dispatch(editTemplate(id, { ...data, type }))
  }

  const create = async data => {
    return dispatch(addTemplate({ ...data, type }))
  }

  const remove = async id => {
    return dispatch(deleteTemplate(id))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const templates = list.filter(item => item.type === type)

  return {
    templates,
    loading,
    update,
    create,
    error,
    current,
    remove,
    reload
  }
}
