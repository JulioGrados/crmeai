import { AlertStyled } from './styles'

export const Alert = ({ type, children }) => (
  <AlertStyled type={type}>{children}</AlertStyled>
)
