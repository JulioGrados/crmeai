import styled from 'styled-components'
import { Input, Button } from '../base'

export const HeaderMain = styled.header`
  height: 56px;
  background-color: #fff;
  box-shadow: 0px 1px 1px 0px rgba(0, 0, 0, .16);
  border-bottom: 1px solid #dfdfdf;
`

export const HeaderContainer = styled.div`
  height: 56px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const HeaderName = styled.h3`
  font-size: 18px;
  font-weight: 600;
`

export const HeaderCenter = styled.div`
  display: flex;
  align-items: center;
`

export const HeaderLeft = styled.div`
  height: 50px;
  line-height: 50px;
  display: flex;
  align-items: center;
`

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
`

export const HeaderImg = styled.img`
  margin-right: 15px;
  cursor: pointer;
`

export const HeaderSearch = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`

export const HeaderInput = styled(Input)`
  width: 250px;
  height: 34px;
  position: relative;
  color: #010101;
  padding-left: 38px;
  outline: none;
  border-radius: 50px;
  :focus {
    color: #010101;
    font-weight: 400;
  }
`

export const HeaderIconSearch = styled.div`
  position: absolute;
  top: 8px;
  left: 12px;
  display: flex;
  z-index: 1;
`

export const HeaderPipe = styled.ul`
  margin-left: 20px;
  display: flex;
  align-items: center;
`

export const HeaderPipeItem = styled.li`
  width: 56px;
  height: 41px;
  line-height: 41px;
  cursor: pointer;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.selected ? '#0077E2' : 'none')};
  margin-top: 10px;
  :hover {
    background-color: #0077E2;
  }
`

export const HeaderButton = styled(Button)`
  width: 180px;
  height: 34px;
  box-shadow: 0px 0px 1px 0px rgba(0, 0, 0, 0.5);
  text-transform: capitalize;
  font-size: 14px;
  font-weight: 300;
  :hover {
    transform: scale(1.02);
  }
`

export const HeaderMenuShow = styled.div`
  position: relative;
  :active > ul {
    display: block;
  }
`

export const HeaderMenuText = styled.li`
  width: 100%;
  font-size: 13px;
  font-weight: 300;
  float: none;
  display: block;
  color: #010101;
  padding: 10px;
  cursor: pointer;
  :hover {
    font-weight: 400;
    background-color: rgba(0, 119, 226, 0.2);
  }
`

export const HeaderMenuDeploy = styled.ul`
  display: ${props => (props.activeMenu === 'user' ? 'block' : 'none')};
  width: 155px;
  background-color: #fff;
  position: absolute;
  -webkit-box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.15);
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.15);
  right: -10px;
  top: 37px;
  z-index: 1;
  padding: 10px 0px;
  ::after {
    position: absolute;
    content: '';
    background: #fff;
    width: 10px;
    height: 10px;
    bottom: 100%;
    -webkit-transform-origin: center center;
    -ms-transform-origin: center center;
    transform-origin: center center;
    box-shadow: -1px -1px 0 rgba(0, 0, 0, 0.05);
    -webkit-transform: translate(-50%, 50%) rotate(45deg);
    -ms-transform: translate(-50%, 50%) rotate(45deg);
    transform: translate(-50%, 50%) rotate(45deg);
    left: 91%;
    border-radius: 3px 0 0 0;
  }
`

export const HeaderMenuItem = styled.div`
  margin-left: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  position: relative;
`

export const HeaderMenuItemUsername = styled.p`
  margin: 0 10px;
  color: #010101;
  font-weight: 400;
  font-size: 14px;
`

export const HeaderMenuItemCircle = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background-color: #3b444c;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const HeaderMenuItemTriangle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const HeaderOut = styled.header`
  height: 70px;
`

export const HeaderOutContent = styled.div`
  height: 70px;
  display: flex;
  align-items: center;
`

export const HeaderOutImg = styled.img`
  display: block;
  margin: 0 auto;
`

export const LeadsList = styled.ul`
  position: absolute;
  top: 35px;
  left: 0;
  right: 0;
  width: 100%;
  background-color: #fff;
  z-index: 1;
  padding: 5px 0px;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.5);
`

export const LeadsListDiv = styled.div`
  width: 250px;
  height: 52px;
`

export const LeadItem = styled.li`
  display: flex;
  flex-direction: column;
  padding: 5px 10px;
  cursor: pointer;
  :hover {
    background-color: #f1f1f1;
  }
`

export const LeadItemNames = styled.h4`
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  height: auto;
  line-height: 1.7;
  white-space: nowrap;
  width: 230px;
  float: left;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const LeadItemDates = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: auto;
  line-height: 1.7;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const LeadItemDatesItem = styled.span`
  font-size: 12px;
  height: auto;
  line-height: 1.7;
  white-space: nowrap;
  width: 230px;
  float: left;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const LeadsPlus = styled.a`
  font-size: 13px;
  color: #0077e2;
  font-weight: 500;
  height: auto;
  line-height: 1.7;
  padding: 5px 10px;
  display: block;
  cursor: pointer;
  :hover {
    color: #014583;
  }
`

export const BoardHeaderContainer = styled.div`
  margin: 10px 0;
`

export const BoardHeaderDiv = styled.div`
  display: flex;
  justify-content: flex-end;
`
