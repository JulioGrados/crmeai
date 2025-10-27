import { useRouter } from 'next/router'
import { isLoggedUser } from 'utils/functions/auth'
import { SendForm } from '../../components/send/template/index'
import { Header, HeadPage } from '../../components'
import { Section, Container } from '../../components/base'

const EnviosDetallePage = () => {
  const router = useRouter()
  const { su, to, body } = router.query

  const convertText = (str) => {
    return str.replace(/[\x26\x0A\<>'"]/g, function (str) { return '&#' + str.charCodeAt(0) + ';' })
  }

  const convertBr = (str) => {
    return str.replace(/&#10;/g, '<br/>')
  }

  const content = convertBr(convertText(decodeURI(encodeURI(body))))

  return (
    <>
      <HeadPage />
      <Header isPipe />
      <Section>
        <Container>
          <SendForm su={su} to={to} body={content} />
        </Container>
      </Section>
    </>
  )
}

EnviosDetallePage.getInitialProps = async ctx => isLoggedUser(ctx)

export default EnviosDetallePage
