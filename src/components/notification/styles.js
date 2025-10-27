import styled from 'styled-components'

export const NotificationCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${props => props.status ? '#04C70E' : '#EBEDF4'};
  text-align: center;
  line-height: 45px;
`

export const NotificationTime = styled.div`
  width: 95px;
  height: 100%;
  line-height: normal;
  margin-left: 10px;
`

export const NotificationTimeHour = styled.span`
  display: inline-block;
  letter-spacing: 2px;
  font-weight: 600;
  line-height: normal;
  width: 100%;
`

export const NotificationTimeStatus = styled.span`
  display: inline-block;
  font-weight: 400;
  color: #747678;
  font-size: 12px;
`

export const NotificationIcon = styled.a`
  display: flex;
  align-items: center;
  position: relative;
  width: 135px;
`

export const NotificationCount = styled.div`
  position: absolute;
  top: -5px;
  right: -10px;
  width: 17px;
  height: 17px;
  line-height: 17px;
  text-align: center;
  font-weight: 400;
  color: #fff;
  font-size: 10px;
  background-color: red;
`

export const NotificationButton = styled.a`
  margin: 10px 0;
  display: inline-block;
  width: 120px;
  height: 34px;
  line-height: 34px;
  border-radius: 4px;
  color: #fff;
  box-shadow: 0px 0px 1px 0px rgba(0, 0, 0, 0.5);
  text-transform: capitalize;
  font-size: 13px;
  font-weight: 500;
  background-color: ${props => props.status ? '#EC0811' : '#04C70E'};
  :hover {
    transform: scale(1.01);
  }
`

export const NotificationList = styled.div`
  display: block;
  background-color: #fff;
  position: absolute;
  right: -7px;
  top: 45px;
  z-index: 1;
  -webkit-box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.15);
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.15);
  background: #fff;
  text-align: center;
  width: 150px;
  font-size: 13px;
  ::after {
    position: absolute;
    /* z-index: 1001; */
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
    left: 93%;
    border-radius: 3px 0 0 0;
  }
`

export const NotificationTitle = styled.h4`
  padding: 5px 10px;
  margin: 0;
  font-size: ${props => (props.isPage ? '17px' : '13px')};
  font-weight: 500;
  text-align: left;
  border-bottom: 1px solid #e4e6ed;
`

export const NotificationItems = styled.div`
  height: ${props =>
    props.isPage ? 'auto' : props.isActive ? '350px' : '70px'};
  width: 100%;
  overflow-y: ${props => (props.isPage ? 'none' : 'scroll')};
  position: relative;
  padding-bottom: 30px;
  padding-top: ${props => (props.isActive ? '0px' : '10px')};
  text-align: center;
  color: ${props => (props.isActive ? '#010101' : '#ccc')};
  font-size: 12px;
`

export const NotificationPlus = styled.p`
  margin: 0;
  position: absolute;
  bottom: 0;
  width: 100%;
  left: 0;
  right: 0;
  background-color: #fff;
  padding: 5px 10px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  color: #113feb;
  border-top: 1px solid #e4e6ed;
  span {
    cursor: pointer;
    :hover {
      transform: scale(1.02);
    }
  }
`

export const NotificationItemStyled = styled.a`
  width: 100%;
  padding: 5px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #e4e6ed;
  background-color: ${props => (props.viewed ? '#fff' : '#f1f1f1')};
  cursor: pointer;
  :hover {
    background-color: #e4e6ed;
  }
`

export const NotificationItemContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: calc(100% - 25px);
  padding-right: 10px;
`

export const NotificationItemTitle = styled.h5`
  margin: 0;
  text-align: left;
  font-size: 12px;
  font-weight: 400;
  color: #010101;
`

export const NotificationItemText = styled.p`
  margin: 0px 0px 0px 0px;
  text-align: left;
  font-size: 12px;
  color: #010101;
`

export const NotificationItemType = styled.div`
  border: 1px solid;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  text-align: center;
  vertical-align: middle;
  line-height: 25px;
`

export const Notifications = styled.div`
  width: 100%;
  padding: 0px 0px 50px 0px;
`
