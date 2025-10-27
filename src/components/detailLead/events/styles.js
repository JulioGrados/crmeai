import styled from 'styled-components'

export const EventSectionMenu = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 30px 0px 10px 0px;
`

export const EventSectionMenuItem = styled.li`
  color: #747678;
  font-weight: 400;
  text-transform: uppercase;
  margin: 0 10px;
  font-size: 12px;
`

export const EventSectionMenuItemText = styled.a`
  cursor: pointer;
  padding-bottom: 5px;
  border-bottom: 1px solid ${props => (props.selected ? '#9013FE' : 'none')};
  color: ${props => (props.selected ? '#9013FE' : '#747678')};
  :hover {
    border-bottom: 1px solid #747678;
  }
`

export const EventSectionText = styled.p`
  margin: 0 auto;
  text-align: center;
  color: #4a4a4a;
  font-size: 13px;
  font-weight: 400;
  padding-top: 20px;
`
