import { isLoggedUser } from 'utils/functions/auth'

import { Header, DetailLead } from '../../components'
import { Section, Container } from '../../components/base'

import { detailUser } from 'utils/api/users'
import { payloadToData } from 'utils/functions/user'

const DetailSalePage = ({ user }) => {
  return (
    <>
      <Header isPipe={true} />
      <Section>
        <Container>{user && <DetailLead user={user} />}</Container>
      </Section>
    </>
  )
}

DetailSalePage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { id } = ctx.query
  const data = await detailUser(id, {}, jwt)
  if (data.success) {
    return { user: payloadToData(data) }
  }
  return {}
}

export default DetailSalePage
