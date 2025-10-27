import styled from 'styled-components'

function getColor ({ type, theme }) {
  switch (type) {
    case 'error':
      return theme.danger
    case 'success':
      return theme.success
    case 'warning':
      return theme.warning
  }
}

export const AlertStyled = styled.p`
  font-size: 14px;
  font-weight: 400;
  margin: 10px 0px 0px 0px;
  padding: 10px;
  text-align: center;
  color: ${props => getColor(props)};
  border: 1px solid ${props => getColor(props)};
`
