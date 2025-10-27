import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useDeals } from '../hooks'
import {
  getCompanies,
  editCompany,
  addCompany,
  deleteCompany,
  reloadState
} from '../redux/reducers/company'

export const useCompanies = () => {
  const { list, loading, error, current } = useSelector(state => state.company)
  const dispatch = useDispatch()
  const { deal } = useDeals()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getCompanies())
    }
  }, [])

  const update = async (id, data) => {
    return dispatch(editCompany(id, data))
  }

  const create = async data => {
    return dispatch(addCompany(data))
  }

  const remove = async id => {
    return dispatch(deleteCompany(id))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const companies = list
  let company
  if (deal.company) {
    company = list.find(item => item._id === deal.company.ref)
  }
  return {
    companies,
    company,
    list,
    loading,
    update,
    create,
    error,
    current,
    remove,
    reload
  }
}
