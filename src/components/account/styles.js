import styled from 'styled-components'

export const CallModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  display: flex;
  :hover {
    text-decoration: underline;
  }
`

export const AccountTitle = styled.h2`
  font-size: 18px;
  margin: 0 0 10px 0;
  text-align: left;
  font-weight: 600;
`

export const AccountText = styled.span`
  display: block;
  margin: 5px 0px 10px 0px;
  font-size: 14px;
`

export const AccountSearch = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`

export const AccountSearchInput = styled.div`
  width: 49%;
`

export const AccountSearchButton = styled.a`
  width: 49%;
  margin-top: 0;
  margin-bottom: 12px;
  height: 34px;
  line-height: 34px;
  :hover {
    transform: scale(1.02);
  }
`

export const AccountSearchItem = styled.div`
  margin-bottom: 15px;
`

export const AccountSearchTitle = styled.h4`
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 5px 0;
`

export const AccountSearchThree = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const AccountSearchThreeItem = styled.div`
  width: 32%;
`
