import { LoginInput, LoginBoxData } from './styles'

export const IconInput = ({ icon, ...props }) => {
  return (
    <LoginBoxData>
      {icon}
      <LoginInput {...props} />
    </LoginBoxData>
  )
}
