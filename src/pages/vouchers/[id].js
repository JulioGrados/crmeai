import { isLoggedUser } from 'utils/functions/auth'

import { Header, VoucherForm, HeadPage, Aside } from '../../components'
import { Section, Container, Main, Body } from '../../components/base'

import { detailVoucher } from 'utils/api/vouchers'
import { payloadToData } from 'utils/functions/voucher'

const VoucherEditPage = ({ voucher }) => {
  return (
    <>
      <HeadPage title='Vouchers' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Voucher" />
          <Section>
            <Container>{voucher && <VoucherForm voucher={voucher} />}</Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

VoucherEditPage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { id } = ctx.query
  const data = await detailVoucher(id, {}, jwt)
  if (data.success) {
    return { voucher: payloadToData(data) }
  }
  return {}
}

export default VoucherEditPage
