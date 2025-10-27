import Link from 'next/link'
import { Form, FormItem, Input, EditorCK, Alert } from '../base'
import { useStorage, useSession } from '../../hooks'
import { SelectAssessor } from '../assessor/selectAssessor'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtn,
  HeaderTemplateBtnColor,
  BodyTemplate,
  BodyTemplateTitle
} from './styles'

export const TemplateSend = ({ onSubmit, loading, error, to, su, body }) => {
  const { loggedUser } = useSession()
  const { storage, setItem, cleanStorage } = useStorage(
    {
      assigned: loggedUser
        ? {
            username: loggedUser.username,
            ref: loggedUser._id
          }
        : undefined,
      to: to,
      subject: su,
      content: body
    }
  )

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = redirect => {
    onSubmit(storage, redirect, cleanStorage)
  }

  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>
          Enviar Plantilla
        </HeaderTemplateTitle>
        <HeaderTemplateActions>
          <Link href={''}>
            <HeaderTemplateBtn disabled={loading}>Cancelar</HeaderTemplateBtn>
          </Link>

          <HeaderTemplateBtnColor
            disabled={loading}
            onClick={() => handleSubmit(true)}
          >
            Enviar
          </HeaderTemplateBtnColor>
        </HeaderTemplateActions>
      </HeaderTemplate>
      {error && <Alert type='error'>{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <BodyTemplate>
          <BodyTemplateTitle>1.- Datos de Envio</BodyTemplateTitle>
          <FormItem label='to'>
            <Input
              placelholder='to'
              name='to'
              value={storage.to}
              onChange={handleChange}
            />
          </FormItem>
          <FormItem label='subject'>
            <Input
              placelholder='subject'
              name='subject'
              value={storage.subject}
              onChange={handleChange}
            />
          </FormItem>
          <FormItem label='Contenido'>
            <EditorCK
              name='content'
              value={storage.content}
              onChange={handleChange}
            />
          </FormItem>
          <FormItem label='Autor'>
            <SelectAssessor
              name='assigned'
              assessor={storage.assigned}
              onChange={handleChange}
              disabled
            />
          </FormItem>
        </BodyTemplate>
      </Form>
    </>
  )
}
