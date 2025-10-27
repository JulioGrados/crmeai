import styled from 'styled-components'
import { Button, Box } from '../index'
export const ConfirmStyled = styled.div`
  display: block;
`

export const ConfirmRelative = styled.div`
  position: relative;
  z-index: 100;
`

export const ConfirmIcon = styled.div`
  cursor: pointer;
  :hover {
    transform: scale(1.1);
  }
`

export const ConfirmAlert = styled(Box)`
  position: absolute;
  right: 0;
  top: 15px;
  width: 220px;
  z-index: 2;
  border: 1px solid #ccc;
`

export const ConfirmAlertOptions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
`

export const ConfirmAlertText = styled.span`
  display: block;
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 10px;
  text-align: center;
`

export const ConfirmAlertOk = styled(Button)`
  width: 85px;
  height: 34px;
  font-size: 12px;
  :hover {
    transform: scale(1.02);
  }
`

export const ConfirmAlertCancel = styled(Button)`
  width: 85px;
  height: 34px;
  font-size: 12px;
  border: 1px solid #cbcccd;
  color: #cbcccd;
  background-color: #fff;
  :hover {
    background-color: #cbcccd;
    color: #fff;
  }
`
