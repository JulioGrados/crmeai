import { useStorage } from '../../hooks'
import { EditorCK, Alert, Spin, Input } from '../base'

import {
  PreviewStyled,
  PreviewHeader,
  PreviewBodyItem,
  PreviewBodyItemTitleWidth,
  PreviewBodyItemContentWidth,
  PreviewFooter,
  PreviewFooterBtn,
  PreviewFooterBtnColor
} from './styles'

import { replaceContent } from 'utils/functions/transform'
import { useEffect } from 'react'
import { FormBody } from '../base/form/styles'

export const SendForm = ({
  template,
  type,
  onSubmit,
  onCancel,
  loading,
  error,
  disabled
}) => {
  const { storage, setItem, cleanStorage, setItems } = useStorage({
    ...template,
    content: template.content,
    preheader: template.preheader
  })
  useEffect(() => {
    const preheader = replaceContent({
      text: storage.preheader,
      template,
      ...template
    })
    const content = replaceContent({
      text: storage.content,
      template,
      ...template
    })
    setItems({ preheader, content })
  }, [storage.preheader, storage.content])

  const handleSubmit = () => {
    const { content, from, preheader, sender } = storage

    const data = {
      content,
      preheader,
      from,
      sender,
      template
    }
    onSubmit(data, cleanStorage)
  }
  const handleChange = (value, name) => {
    setItem(name, value)
  }

  // console.log('template', template)

  return (
    <>
      {template && (
        <FormBody>
          <PreviewStyled>
            <PreviewHeader>{template.name}</PreviewHeader>
            {type === 'Email' && (
              <>
                <PreviewBodyItem>
                  <PreviewBodyItemTitleWidth>De: </PreviewBodyItemTitleWidth>
                  <PreviewBodyItemContentWidth>
                    <Input
                      placelholder='De'
                      name='from'
                      value={storage.from}
                      onChange={handleChange}
                    />
                  </PreviewBodyItemContentWidth>
                </PreviewBodyItem>
                <PreviewBodyItem>
                  <PreviewBodyItemTitleWidth>
                    Asunto:{' '}
                  </PreviewBodyItemTitleWidth>
                  <PreviewBodyItemContentWidth>
                    <Input
                      placelholder='Asunto'
                      name='preheader'
                      value={storage.preheader}
                      onChange={handleChange}
                    />
                  </PreviewBodyItemContentWidth>
                </PreviewBodyItem>
              </>
            )}
            <PreviewBodyItem>
              <PreviewBodyItemTitleWidth>Contenido:</PreviewBodyItemTitleWidth>
              <PreviewBodyItemContentWidth>
                <EditorCK
                  name='content'
                  value={storage.content}
                  onChange={handleChange}
                />
              </PreviewBodyItemContentWidth>
            </PreviewBodyItem>

            {error && <Alert type='error'>{error}</Alert>}
            <PreviewFooter>
              <PreviewFooterBtn disabled={disabled} onClick={() => onCancel()}>
                Cancelar
              </PreviewFooterBtn>
              { !(template && template.name === 'Speech') && <PreviewFooterBtnColor disabled={disabled} onClick={handleSubmit}>
                {disabled && <Spin isCenter />}{''}
                { type === 'WhatsApp' ? 'Copiar y guardar' : 'Enviar' }
              </PreviewFooterBtnColor>}
            </PreviewFooter>
          </PreviewStyled>
        </FormBody>
      )}
    </>
  )
}
