import styled from 'styled-components'

export const PaycashBody = styled.div`
  margin-bottom: 80px;
`

export const PaycashBodyBottom = styled.a`
  width: 30px;
  height: 30px;
  text-align: center;
  line-height: 30px;
  background-color: #0077e2;
  cursor: pointer;
  color: #fff;
  font-weight: 500;
  :hover {
    background-color: #0084fd;
  }
`

export const PaycashBodyMenssage = styled.span`
  font-size: 13px;
  font-weight: 400;
  display: block;
  margin: 3px 0;
  color: ${props => (props.status === 'Pause' ? '#fab000' : props.status === 'Error' ? '#df1d25' : '#1da686')};
`
