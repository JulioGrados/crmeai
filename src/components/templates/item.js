import Link from 'next/link'
import { Modal, Confirm } from '../base'
import { useState } from 'react'

import { PreviewTemplate } from './preview'
import { useTemplates } from '../../hooks'

import {
  BodyTemplateItem,
  BodyTemplateItemTitle,
  BodyTemplateItemText,
  BodyTemplateItemActions,
  BodyTemplateItemAction
} from './styles'

export const TemplateItem = ({ name, description, _id, type, ...rest }) => {
  const [show, changeShow] = useState()
  const { remove } = useTemplates()

  const openModal = () => changeShow(true)
  const closeModal = () => changeShow(false)

  return (
    <BodyTemplateItem>
      <BodyTemplateItemTitle>{name}</BodyTemplateItemTitle>
      <BodyTemplateItemText>{description}</BodyTemplateItemText>
      <BodyTemplateItemActions>
        <Link href={`/${type.toLowerCase()}s/${_id}`}>
          <BodyTemplateItemAction>Editar</BodyTemplateItemAction>
        </Link>
        <BodyTemplateItemAction onClick={openModal}>
          Vista previa
        </BodyTemplateItemAction>
        <Confirm
          message='¿Esta seguro de eliminar esta plantilla?'
          onOk={() => remove(_id)}
        >
          <BodyTemplateItemAction>Eliminar</BodyTemplateItemAction>
        </Confirm>
      </BodyTemplateItemActions>
      <Modal visible={show} onClose={closeModal} title='Vista Previa'>
        <PreviewTemplate {...rest} name={name} />
      </Modal>
    </BodyTemplateItem>
  )
}
