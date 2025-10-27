import { isLoggedUser, isLoggedRole } from 'utils/functions/auth'
import { Header, HeadPage, GeneralSearch, Aside } from '../../components'
import { Section, Container, Main, Body } from '../../components/base'

const SearchGeneralPage = () => {
  return (
    <>
      <HeadPage title='Búsqueda General' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Busqueda" />
          <Section>
            <Container>
              <GeneralSearch />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

SearchGeneralPage.getInitialProps = async ctx => {
  await isLoggedUser(ctx)
  // await isLoggedRole(ctx)
}

export default SearchGeneralPage
