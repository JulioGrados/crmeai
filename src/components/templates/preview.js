import {
  PreviewStyled,
  PreviewHeader,
  PreviewBodyItem,
  PreviewBodyItemTitle,
  PreviewBodyItemContent
} from './styles'
import { FormBody } from '../base/form/styles'
export const PreviewTemplate = ({ content, from, preheader, type, name }) => {
  console.log('preheader', preheader)
  return (
    <FormBody>
      <PreviewStyled>
        <PreviewHeader>{name}</PreviewHeader>
        {type === 'Email' && (
          <>
            <PreviewBodyItem>
              <PreviewBodyItemTitle>Asunto:</PreviewBodyItemTitle>
              <PreviewBodyItemContent>{preheader}</PreviewBodyItemContent>
            </PreviewBodyItem>
            <PreviewBodyItem>
              <PreviewBodyItemTitle>De:</PreviewBodyItemTitle>
              <PreviewBodyItemContent>{from}</PreviewBodyItemContent>
            </PreviewBodyItem>
          </>
        )}
        {preheader !== 'Accesos a Moodle' && <PreviewBodyItem>
          <PreviewBodyItemContent
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </PreviewBodyItem>}
      </PreviewStyled>
    </FormBody>
  )
}
