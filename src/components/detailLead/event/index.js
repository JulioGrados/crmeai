import { EventMain, EventMainTitle } from './styles'
export const EventSection = ({ title, children }) => {
  return (
    <EventMain>
      <EventMainTitle>{title}</EventMainTitle>
      {children}
    </EventMain>
  )
}
