import Link from 'next/link'
import { Form, FormItem, Input, EditorCK, TextArea } from '../base'
import { useStorage, useSession } from '../../hooks'
import { SelectAssessor } from '../assessor/selectAssessor'
import { Variables } from './variables'
import { SelectArea } from './area'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtn,
  HeaderTemplateBtnColor,
  BodyTemplate,
  BodyTemplateTitle
} from './styles'

export const TemplateForm = ({ template, onSubmit, type, loading, error }) => {
  const { loggedUser } = useSession()
  const { storage, setItem, cleanStorage } = useStorage(
    template || {
      author: loggedUser
        ? {
            username: loggedUser.username,
            ref: loggedUser._id
          }
        : undefined
    }
  )

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = redirect => {
    storage.subject = storage.sender
    onSubmit(storage, redirect, cleanStorage)
  }

  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>
          {template ? 'Actualizar' : 'Crear'} Plantilla de {type}
        </HeaderTemplateTitle>
        <HeaderTemplateActions>
          <Link href={`/${type.toLowerCase()}s`}>
            <HeaderTemplateBtn disabled={loading}>Cancelar</HeaderTemplateBtn>
          </Link>
          {!template && (
            <HeaderTemplateBtn
              disabled={loading}
              onClick={() => handleSubmit(false)}
            >
              Guardar y añadir otro
            </HeaderTemplateBtn>
          )}
          <HeaderTemplateBtnColor
            disabled={loading}
            onClick={() => handleSubmit(true)}
          >
            {template ? 'Editar ' : 'Crear '} Plantilla
          </HeaderTemplateBtnColor>
        </HeaderTemplateActions>
      </HeaderTemplate>
      <Form onSubmit={handleSubmit}>
        <BodyTemplate>
          <BodyTemplateTitle>1.- Información</BodyTemplateTitle>
          <FormItem label='Nombre'>
            <Input
              placelholder='Nombre'
              name='name'
              value={storage.name}
              onChange={handleChange}
            />
          </FormItem>
          <FormItem label='Descripción'>
            <TextArea
              placelholder='Descripción'
              name='description'
              value={storage.description}
              onChange={handleChange}
              isSimple
            />
          </FormItem>
          <FormItem label='Contenido'>
            <EditorCK
              name='content'
              value={storage.content}
              onChange={handleChange}
            />
          </FormItem>
          <FormItem label='Variables'>
            <Variables
              name='variables'
              variables={storage.variables}
              onChange={handleChange}
            />
          </FormItem>
          <BodyTemplateTitle>2.- Datos Adicionales</BodyTemplateTitle>
          <FormItem label='Area'>
            <SelectArea
              name='area'
              area={storage.area}
              onChange={handleChange}
            />
          </FormItem>
          {type === 'Email' && (
            <>
              <FormItem label='De'>
                <Input
                  placelholder='De'
                  name='from'
                  value={storage.from}
                  onChange={handleChange}
                />
              </FormItem>
              <FormItem label='Respuesta'>
                <Input
                  placelholder='Respuesta'
                  name='sender'
                  value={storage.sender}
                  onChange={handleChange}
                />
              </FormItem>
              <FormItem label='Asunto'>
                <Input
                  placelholder='Asunto'
                  name='preheader'
                  value={storage.preheader}
                  onChange={handleChange}
                />
              </FormItem>
            </>
          )}
          <FormItem label='Autor'>
            <SelectAssessor
              name='author'
              assessor={storage.author}
              onChange={handleChange}
            />
          </FormItem>
        </BodyTemplate>
      </Form>
    </>
  )
}
