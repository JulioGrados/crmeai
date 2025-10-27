import { useDeals, useLeads } from '../../hooks'
import { useEffect, useState } from 'react'
import { Spin } from '../base'
import { PipeBodyUserLead } from './pipeBodyUser'

export const DetailLead = ({ deal = {} }) => {
  const [state, setState] = useState(false)
  const { current, setCurrent } = useDeals()
  const leads = useLeads()

  useEffect(() => {
    leads.setCurrent(deal.client)
    setCurrent(deal)
    setState(true)
  }, [deal])

  if (!current) {
    return <Spin />
  }
  return <>{current && deal && state && <PipeBodyUserLead />} </>
}
