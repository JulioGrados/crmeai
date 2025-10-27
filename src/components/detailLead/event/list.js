import { EventListStyled } from './styles'

import { EventItem } from './item'

export const EventList = ({ events }) => {
  return (
    <EventListStyled title='Evento llamada'>
      {events.map(event => (
        <EventItem key={event._id} event={event} />
      ))}
    </EventListStyled>
  )
}
