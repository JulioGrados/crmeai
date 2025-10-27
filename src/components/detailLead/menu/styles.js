import styled from 'styled-components'

import { Box } from '../../base'

export const PipeEventsMenu = styled.ul`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const PipeEventsMenuTotal = styled.div`
  width: 100%;
`

export const PipeEventsMenuItem = styled(Box)`
  width: 100%;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  :hover {
    background-color: rgba(0, 102, 255, 0.1);
  }
`

export const PipeEventsMenuItemName = styled.span`
  display: block;
  margin-left: 8px;
  font-size: 13px;
  font-weight: 300;
`

export const PipeBodyStage = styled.div`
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
