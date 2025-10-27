import { Button, Input } from '../base'

import styled from 'styled-components'

export const LoginBox = styled.div`
  background-color: #fff;
  max-width: 500px;
  box-shadow: 0px 0px 1px 0px rgba(0, 0, 0, 0.5);
  padding: 50px;
  margin: 0 auto;
`

export const LoginBoxTitle = styled.h1`
  font-size: 35px;
  text-transform: uppercase;
  text-align: center;
  font-weight: 800;
  margin: 0 0 30px 0px;
`

export const LoginInput = styled(Input)`
  border-top: 0px;
  border-left: 0px;
  border-right: 0px;
  border-bottom: 1px solid #d0d0d0;
  padding-bottom: 5px;
  padding-left: 35px;
  font-size: 17px;
  ::placeholder {
    font-size: 16px;
  }
  :focus {
    outline: none;
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: 1px solid ${props => props.theme.primary};
  }
`

export const LoginBoxData = styled.div`
  width: 100%;
  position: relative;
  margin-top: 50px;
`

export const IconSvg = styled.svg`
  position: absolute;
  left: 0;
  bottom: 10px;
`

export const LoginButton = styled(Button)`
  font-size: 20px;
  margin-top: 50px;
  text-transform: capitalize;
  height: 55px;
  :hover {
    transform: scale(1.02);
  }
`
