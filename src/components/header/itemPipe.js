import { HeaderPipeItem } from './styles'

import {
  IconBar,
  IconSend,
  IconGeneral,
  IconTodo,
  IconAbout,
  IconWhats,
  IconVale,
  IconInvoice,
  IconAll,
  IconTreasurer
} from '../icons'
import Link from 'next/link'

export const PipeItem = ({ id, current, to }) => {
  const selected = id === current
  let icon = null
  switch (id) {
    case '':
      icon = (
        <IconTodo selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break
    case 'tratos':
      icon = (
        <IconBar selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break
    case 'contabilidad':
      icon = (
        <IconTreasurer selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break
    // case 'todos':
    //   icon = (
    //     <IconAll selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
    //   )
    //   break
    case 'emails':
      icon = (
        <IconAbout selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break

    case 'envios':
      icon = (
        <IconSend selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break
    case 'whatsapps':
      icon = (
        <IconWhats
          selected={selected}
          color={selected ? '#FFF' : '#D8D8D8'}
        />
      )
      break
    case 'vouchers':
      icon = (
        <IconVale
          selected={selected}
          color={selected ? '#FFF' : '#D8D8D8'}
        />
      )
      break
    case 'ordenes':
      icon = (
        <IconInvoice
          selected={selected}
          color={selected ? '#FFF' : '#D8D8D8'}
        />
      )
      break
    case 'search':
      icon = (
        <IconGeneral selected={selected} color={selected ? '#FFF' : '#D8D8D8'} />
      )
      break
  }
  return (
    <Link href={to}>
      <HeaderPipeItem selected={selected}>{icon}</HeaderPipeItem>
    </Link>
  )
}
