import styled, { keyframes, css } from 'styled-components'

import { Box } from '../../base'

const backgroundNoti = keyframes`
  from {
    background-color: rgba(244, 64, 52, 0.31);
  }

  to {
    background-color: rgba(244, 64, 52, 0.31);
  }
`

export const EventMain = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`

export const EventMainTitle = styled.div`
  margin: 25px auto 0px auto;
  background-color: #9b9b9b;
  border-radius: 20px;
  width: 150px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  text-transform: uppercase;
  color: #fff;
  font-size: 13px;
`

export const EventListStyled = styled.ul``

export const EventItemStyled = styled.li`
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-content: center;
  align-items: center;
`

export const EventTypeBox = styled.div`
  width: 35px;

  display: flex;
  align-content: center;
  justify-content: center;
`

export const EventTypeBoxIcon = styled(Box)`
  padding: 0;
  width: 35px;
  height: 35px;
  line-height: 35px;
  border-radius: 50%;
  flex-shrink: 0;
  text-align: center;
`

export const EventTypeBoxNormal = styled(Box)`
  padding: 0;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  flex-shrink: 0;
  text-align: center;
`

export const EventInfoLog = styled.div`
  display: flex;
  flex-direction: column;
  width: calc(100% - 30px);
  margin-left: 10px;
`

export const EventInfoItem = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-left: 10px;
`

export const EventInfoItemNote = styled.p`
  padding: 10px;
  background-color: #fffcdc;
  color: #010101;
  line-height: initial;
  margin: 0;
  font-size: 13px;
  width: 100%;
`

export const EventInfoBox = styled(Box)`
  width: 100%;
  padding: 15px;
  ${props =>
    props.active &&
    css`
      animation: ${backgroundNoti} 2s linear;
    `};
`

export const EventInfoHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: ${props => (props.timeline ? '3px' : '7px')};;
`

export const EventInfoHeaderState = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid ${props => (props.isCompleted ? '#04C70E' : '#979797')};
  background-color: ${props => (props.isCompleted ? '#04C70E' : '#FFF')};
  :hover {
    background-color: #04C70E;
    border: 1px solid #04C70E;
  }
`

export const EventInfoHeaderName = styled.h3`
  font-size: 15px;
  font-weight: 500;
  margin: 0px 0px 0px 8px;
  /* :hover {
    text-decoration: underline;
  } */
`

export const EventInfoHeaderNameLog = styled(EventInfoHeaderName)`
  margin: 0;
`

export const EventInfoList = styled.ul`
  margin-left: 22px;
`

export const EventInfoListItem = styled.li`
  font-size: 12px;
  margin-bottom: 5px;
`

export const EventInfoContent = styled.div`
  display: flex;
  align-items: center;
  margin-top: 2px;
`

export const EventInfoContentRpta = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 400;
  color: #010101;
`

export const EventInfoContentTime = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 400;
  color: #010101;
`

export const EventInfoContentCall = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 400;
  color: #010101;
`

export const EventInfoContentPart = styled.span`
  display: inline-block;
  font-size: 14px;
  font-weight: 500;
  margin: 0 5px;
  color: #010101;
`

export const EventInfoBody = styled.div`
  display: flex;
  align-items: center;
  margin-top: 2px;
`

export const EventInfoBodyDate = styled.span`
  font-size: 12px;
  display: block;
  margin-right: 6px;
  font-weight: 400;
  color: ${props =>
    props.state
      ? '#010101'
      : 'red'};
`

export const EventInfoBodyHour = styled.span`
  font-size: 12px;
  display: block;
  margin-right: 6px;
  font-weight: 400;
  color: ${props =>
    props.state
      ? '#010101'
      : 'red'};
`

export const EventInfoBodyAssesor = styled.span`
  font-size: 12px;
  font-weight: 400;
  display: flex;
  align-items: center;
  color: #010101;
  margin-right: 6px;
  font-weight: 400;
`

export const EventInfoBodyAssesorDiv = styled.div`
  display: flex;
  align-items: center;
  margin-left: 8px;
`

export const EventInfoBodyAssesorDivName = styled.span`
  display: inline-block;
  margin-left: 5px;
`

export const EventInfoBodyUser = styled.div`
  display: flex;
  align-items: center;
`

export const EventInfoBodyUserName = styled.span`
  font-size: 12px;
  display: block;
  margin-left: 3px;
`
