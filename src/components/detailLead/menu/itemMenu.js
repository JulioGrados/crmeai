import { PipeEventsMenuItem, PipeEventsMenuItemName } from './styles'

export const EventsMenuItem = ({ icon, name }) => {
  return (
    <PipeEventsMenuItem>
      {icon}
      <PipeEventsMenuItemName>{name}</PipeEventsMenuItemName>
    </PipeEventsMenuItem>
  )
}
