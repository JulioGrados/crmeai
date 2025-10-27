import { EventTypeBox, EventTypeBoxIcon, EventTypeBoxNormal } from './styles'

export const EventType = ({ icon }) => {
  return (
    <EventTypeBox isLog={!icon}>
      {icon
        ? (
        <EventTypeBoxIcon>{icon}</EventTypeBoxIcon>
          )
        : (
        <EventTypeBoxNormal></EventTypeBoxNormal>
          )}
    </EventTypeBox>
  )
}
