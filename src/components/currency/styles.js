import styled from 'styled-components'

export const ModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  display: flex;
  :hover {
    text-decoration: underline;
  }
`
