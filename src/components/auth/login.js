import { LoginForm } from '../../containers'

import { LoginBox, LoginBoxTitle } from './styles'

export const Login = () => {
  return (
    <LoginBox>
      <LoginBoxTitle>Iniciar Sesión</LoginBoxTitle>
      <LoginForm />
    </LoginBox>
  )
}
