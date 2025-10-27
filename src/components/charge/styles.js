import styled from 'styled-components'

export const ChargeModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  display: flex;
  :hover {
    text-decoration: underline;
  }
`

export const ChargeBody = styled.div`
  padding: 20px 80px;
`

export const ChargeBodyTitle = styled.p`
  background-color: #d5dadc;
  margin: 0 auto;
  padding: 5px;
  text-align: center;
  font-size: 13px;
  font-weight: 500;
  border-radius: 4px;
  text-transform: uppercase;
`

export const ChargeBodyItem = styled.div`
  padding-top: 5px;
  display: flex;
  justify-content: space-between;
`

export const ChargeBodyItemName = styled.h4`
  margin: 0;
  text-align: left;
  font-size: 13px;
  font-weight: 500;
`

export const ChargeBodyItemText = styled.span`
  text-align: rigth;
  font-size: 13px;
`
