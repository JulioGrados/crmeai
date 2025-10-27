import { isLoggedUser } from 'utils/functions/auth'
import { listDeals } from 'utils/api/deals'
import { ListSearch, Header, HeadPage, Aside } from '../../components'
import { Body, Main, Section, Container } from '../../components/base'

const SearchPage = ({ value, leads }) => {
  return (
    <>
      <HeadPage title='Búsqueda' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe value={value} name="Busqueda" />
          <Section>
            <Container>
              <ListSearch value={value} leads={leads} />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

SearchPage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { value } = ctx.query

  const options = await listDeals(
    {
      query: {
        status: { $in: ['Abierto', 'Perdido'] },
        'assessor.ref': ctx.currentUser._id
      },

      populate: ['client'],
      select:
        'students startDate progress progressPayment statusActivity status createdAt',
      sort: 'startDate'
    },
    jwt
  )

  if (value && options) {
    const leads = options.filter(item => {
      const includeNames =
        item.client &&
        item.client.names &&
        item.client.names.toLowerCase().includes(value.toLowerCase())
      const includeEmail =
        item.client &&
        item.client.email &&
        item.client.email.toLowerCase().includes(value.toLowerCase())
      const includeMobile =
        item.client &&
        item.client.mobile &&
        item.client.mobile.toString().includes(value.toLowerCase())
      return !value || includeNames || includeEmail || includeMobile
    })

    return { value, leads }
  }

  return {}
}

export default SearchPage
