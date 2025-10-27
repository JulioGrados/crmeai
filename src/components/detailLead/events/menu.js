import {
  EventSectionMenu,
  EventSectionMenuItem,
  EventSectionMenuItemText
} from './styles'

export const MenuEvents = ({ type, setType }) => {
  return (
    <EventSectionMenu>
      <EventSectionMenuItem>
        <EventSectionMenuItemText selected={!type} onClick={() => setType('')}>
          Todos
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'call'}
          onClick={() => setType('call')}
        >
          Llamadas
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'whatsApp'}
          onClick={() => setType('whatsApp')}
        >
          Whatsapps
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'email'}
          onClick={() => setType('email')}
        >
          Correos
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'sale'}
          onClick={() => setType('sale')}
        >
          Ventas
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'receipt'}
          onClick={() => setType('receipt')}
        >
          Recibos
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
      <EventSectionMenuItem>
        <EventSectionMenuItemText
          selected={type === 'charge'}
          onClick={() => setType('charge')}
        >
          Referencias
        </EventSectionMenuItemText>
      </EventSectionMenuItem>
    </EventSectionMenu>
  )
}
