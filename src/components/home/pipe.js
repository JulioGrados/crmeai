import Link from 'next/link'
import {
  Pipe,
  PipeName,
  PipeText,
  PipeNumber,
  PipeNotification
} from './styles'

import { IconBell } from '../icons'

export const PipeItem = ({ name, text, icon, to = '/', notifications = 0 }) => {
  const color = notifications > 0 ? '#FFF' : '#D9DDE1'
  return (
    <Link href={to}>
      <Pipe>
        {icon}
        <PipeName>{name}</PipeName>
        <PipeText>{text}</PipeText>
        <PipeNotification alert={notifications}>
          {notifications > 0 && <PipeNumber>{notifications}</PipeNumber>}
          <IconBell size='13' color={color} />
        </PipeNotification>
      </Pipe>
    </Link>
  )
}
