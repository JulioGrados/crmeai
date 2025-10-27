import { isLoggedUser } from 'utils/functions/auth'

import { Header, HeadPage, Aside } from '../../components'
import { TemplateEdit } from '../../containers'
import { Section, Container, Main, Body } from '../../components/base'

import { detailTemplate } from 'utils/api/templates'
import { payloadToData } from 'utils/functions/template'

const TemplateEditPage = ({ template }) => {
  return (
    <>
      <HeadPage title='Email' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Emails" />
          <Section>
            <Container>
              {template && <TemplateEdit template={template} type='Email' />}
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

TemplateEditPage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { id } = ctx.query
  const data = await detailTemplate(id, {}, jwt)
  if (data.success) {
    return { template: payloadToData(data) }
  }
  return {}
}

export default TemplateEditPage
