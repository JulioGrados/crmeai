import { Box } from '../base'

import styled from 'styled-components'

export const Progresses = styled.div`
  display: flex;
  align-items: stretch;
  overflow-x: scroll;
  overflow-y: hidden;
  padding: 20px 0px;
  height: 100%;
  width: 100%;
`

export const Progress = styled(Box)`
   display: flex;
  flex-direction: column;
  ${props =>
    props.type === 'accounting'
      ? 'width: 20%;'
      : props.type === 'sale'
      ? 'width: 17%;'
      : 'width: 250px;q'}
  flex-shrink: 0;
  padding: 0px 0px 20px 0px;
  position: relative;
  background-color: initial;
`

export const ProgressHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 5px;
  border-top: 1px solid rgb(150, 160, 180);
  height: 65px;
  position: sticky;
  top: 0px;
  z-index: 0;
  ::after {
    content: '';
    height: 1px;
    background: rgb(150, 160, 180);
    width: 100%;
    position: absolute;
    bottom: -1px;
    z-index: 1;
  }
`

export const ProgressDiv = styled.div`
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  flex-direction: row;
  background: #f0f2f5;
  height: 65px;
  padding-left: 8px;
  padding-right: 16px;
  ${props =>
    props.name === 'Prospecto' || props.name === 'Nuevo'
      ? 'margin: 0'
      : 'margin: 0px 0px 0px 11px'};
  width: 100%;
`

export const ProgressHeaderSvg = styled.div`
  display: flex;
  position: absolute;
  left: 0;
`

export const ProgressHeaderTitle = styled.h3`
  font-size: 17px;
  font-weight: 600;
  margin: 0;
  text-align: left;
  line-height: initial;
`

export const ProgressHeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 5px 0;
  align-content: space-between;
`

export const ProgressHeaderNote = styled.div`
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
`

export const ProgressHeaderAlert = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 9px;
  color: #fff;
  background-color: ${props => props.delay ? '#EC0811' : props.now ? '#FFB702' : props.todo ? '#04C70E' : '#747678'};
  border-radius:4px;
  width: 34px;
  height: 18px;
  line-height: 18px;
  text-align: center;
  margin-right: 3px;
`

export const ProgressHeaderNumber = styled.span`
  font-weight: 300;
  font-size: 13px;
  line-height: initial;
`

export const ProgressButtonPlus = styled.div``

export const ProgressPlus = styled.button`
  width: 30px;
  height: 30px;
  line-height: 30px;
  border-radius: 50%;
  text-align: center;
  font-weight: 400;
  color: #fff;
  font-size: 17px;
  background-color: #0077E2;
  border: none;
  cursor: pointer;
  margin-left: 10px;
  :hover {
    background-color: #062189;
  }
`
