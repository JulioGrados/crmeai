import {
  Progress,
  ProgressHeader,
  ProgressDiv,
  ProgressHeaderSvg,
  ProgressHeaderTitle,
  ProgressHeaderNote,
  ProgressHeaderAlert,
  ProgressHeaderNumber,
  ProgressHeaderContent
} from './styles'

import { IconRight } from '../icons'

export const ProgressItem = ({
  name,
  delay = 2,
  todo = 2,
  now = 2,
  done = 2,
  total = 10,
  _id,
  order,
  children,
  type
}) => {
  return (
    <Progress title={'Usuario ' + name} type={type} key={_id}>
      <ProgressHeader>
        <ProgressDiv name={name}>
          {name !== 'Prospecto' && name !== 'Nuevo' && (
            <ProgressHeaderSvg>
              <IconRight />
            </ProgressHeaderSvg>
          )}
          <ProgressHeaderContent>
            <ProgressHeaderTitle>{name}</ProgressHeaderTitle>
            <ProgressHeaderNote>
              <ProgressHeaderAlert delay>{delay}</ProgressHeaderAlert>
              <ProgressHeaderAlert now>{now}</ProgressHeaderAlert>
              <ProgressHeaderAlert todo>{todo}</ProgressHeaderAlert>
              <ProgressHeaderAlert done>{done}</ProgressHeaderAlert>
              {/* <ProgressHeaderNumber>/{total} tratos</ProgressHeaderNumber> */}
            </ProgressHeaderNote>
          </ProgressHeaderContent>
        </ProgressDiv>
      </ProgressHeader>
      {children}
    </Progress>
  )
}
