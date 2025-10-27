import styled, { keyframes } from 'styled-components'
const rotate = keyframes`
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
`

export const SpinLoader = styled.div`
  width: ${props => props.size};
  height: ${props => props.size};
  border: 3px solid rgba(29, 161, 242, 0.2);
  border-left-color: rgb(29, 161, 242);
  border-radius: 50%;
  background: transparent;
  animation-name: ${rotate};
  animation-iteration-count: infinite;
  animation-duration: 1s;
  animation-timing-function: linear;
  position: relative;
  margin: ${props => (props.isCenter ? '0 auto' : '0 10px 0 0')};
`
