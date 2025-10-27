import { PipesList } from './styles'
import { PipeItem } from './pipe'
import { IconHeadphones } from '../icons'
import { useDeals, useProgress, useSession } from '../../hooks'
import { useState, useEffect } from 'react'

export const Pipes = () => {
  const [state, setState] = useState(false)
  const { user } = useSession()

  useEffect(() => {
    const band = user && user.roles.find(item => item === 'Tesorero')
    band && setState(true)
  }, [user])

  const { list, deals } = useDeals({ isList: true })
  const { listProgress } = useProgress()

  const won = listProgress.find(item => item.key === 'won')
  const prospects = deals.filter(item => item.status === 'Abierto').length
  const bills = deals.filter(item => item.status === 'Ganado').length

  const wons = list.find(item => won && item.progress === won._id)
  const billsDelayed = wons ? wons.deals.length : 0

  const delayed = deals.filter(
    item => item.pipe === 'deals' && item.statusActivity === 'delay'
  ).length

  return (
    <PipesList>
      <PipeItem
        icon={<IconHeadphones />}
        name='Tratos'
        text={`${prospects} prospectos`}
        notifications={delayed}
        to='/tratos'
      />
      {state && (
        <PipeItem
          icon={<IconHeadphones />}
          name='Contabilidad'
          text={`${bills} facturas`}
          to='/contabilidad'
          notifications={billsDelayed}
        />
      )}
      <PipeItem
        icon={<IconHeadphones />}
        name='Cursos'
        text='2 cursos'
        notifications={2}
        to='/'
      />
    </PipesList>
  )
}
