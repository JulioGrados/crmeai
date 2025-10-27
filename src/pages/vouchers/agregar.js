import { isLoggedUser } from 'utils/functions/auth'

import { Header, VoucherForm, HeadPage, Aside } from '../../components'
import { Section, Container, Main, Body } from '../../components/base'

const VoucherAddPage = () => {
  return (
    <>
      <HeadPage title='Agregar voucher' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Voucher" />
          <Section>
            <Container>
              <VoucherForm />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

VoucherAddPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default VoucherAddPage
