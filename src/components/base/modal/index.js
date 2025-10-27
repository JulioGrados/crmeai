import { IconClose } from '../../icons'

import {
  ModalContent,
  ModalItem,
  ModalClose,
  ModalHeader,
  ModalTitle
} from './styles'

export const Modal = ({ visible, onClose, children, title }) => {
  return (
    <ModalItem visible={visible}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
          {onClose && <ModalClose onClick={() => onClose()}>
            <IconClose size='15px' />
          </ModalClose>}
        </ModalHeader>
        {visible && children}
      </ModalContent>
    </ModalItem>
  )
}
