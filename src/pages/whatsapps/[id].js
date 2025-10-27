import { isLoggedUser } from 'utils/functions/auth'

import { Header, HeadPage, Aside } from '../../components'
import { TemplateEdit } from '../../containers'
import { Section, Container, Body, Main } from '../../components/base'

import { detailTemplate } from 'utils/api/templates'
import { payloadToData } from 'utils/functions/template'

const WhatsappEdit = ({ template }) => {
  return (
    <>
      <HeadPage title='Whatsapp' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Whatsapp" />
          <Section>
            <Container>
              {template && <TemplateEdit template={template} type='WhatsApp' />}
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

WhatsappEdit.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { id } = ctx.query
  const data = await detailTemplate(id, {}, jwt)
  if (data.success) {
    return { template: payloadToData(data) }
  }
  return {}
}

export default WhatsappEdit
