import moment from 'moment'
import { EventSection } from '../event'
import { EventList } from '../event/list'
import {
  useLeads
} from '../../../hooks'
import { useState } from 'react'

import { MenuEvents } from './menu'

import { EventSectionText } from './styles'

export const Events = ({ calls, whatsapps, emails, sales, timelines, receipts, charges }) => {
  const [type, setType] = useState('')

  const { user } = useLeads()

  if (!user) {
    return null
  }

  const events = [...calls, ...whatsapps, ...emails, ...sales, ...timelines, ...receipts, ...charges]

  const planned = events
    .filter(event => !event.isCompleted)
    .sort((a, b) => {
      return moment(a.fullDate).diff(moment(b.fullDate))
    })

  const compled = events
    .filter(event => event.isCompleted && (!type || event.type === type))
    .sort((a, b) => {
      return moment(b.fullDate).diff(moment(a.fullDate))
    })

  return (
    <>
      <EventSection title='Planeado'>
        {planned.length === 0 && (
          <EventSectionText>No tienes eventos pendientes</EventSectionText>
        )}
        <EventList events={planned} />
      </EventSection>
      <EventSection title='Completados'>
        <MenuEvents type={type} setType={setType} />
        <EventList events={compled} />
      </EventSection>
    </>
  )
}
