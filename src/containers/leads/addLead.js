import { LeadForm } from '../../components'
import { useLeads } from '../../hooks'
import { Spin } from '../../components/base'
import { useEffect } from 'react'

export const AddLead = ({ onSuccess }) => {
  // const { current, loading, error, setCurrent } = useLeads()

  // useEffect(() => {
  //   if (current) {
  //     setCurrent(null)
  //   }
  // }, [])

  // if (current) {
  //   return <Spin />
  // }

  return <LeadForm onSuccess={onSuccess} />
}
