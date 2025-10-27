import styled from 'styled-components'

import { Button } from '../../base'

export const AdvanceMain = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const AdvanceMainTitle = styled.h2`
  margin: 0;
  font-size: 22px;
  font-weight: 600;
`

export const AdvanceMainInfo = styled.div`
  display: flex;
  align-items: center;
`

export const AdvanceMainStatus = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: ${props =>
    props.status === 'Perdido'
      ? '#EC0811'
      : props.status === 'Ganado'
      ? '#04C70E'
      : '#010101'};
`

export const AdvanceMainInfoSuccess = styled(Button)`
  background-color: #04C70E;
  /* border: 1px solid ${props => props.theme.success}; */
  color:#FFF;
  width: 90px;
  height: 34px;
  line-height: 34px;
  margin-left: 5px;
  border-radius: 4px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 14px;
  :hover {
    background-color: ${props => props.theme.success};
    color: #fff;
  }
`

export const AdvanceAccountingPayment = styled(Button)`
  background-color: #04C70E;
  /* border: 1px solid ${props => props.theme.success}; */
  color:#FFF;
  padding: 0px 20px;
  height: 40px;
  margin: 0 3px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 14px;
  border-radius: 2px;
  box-shadow: 0 2px 0 rgb(0 0 0 / 5%);
  :hover {
    background-color: ${props => props.theme.success};
    color: #fff;
  }
`

export const AdvanceMainInfoOpen = styled(Button)`
  background-color: #fff;
  border: 1px solid #999;
  color: #999;
  width: 100px;
  height: 35px;
  margin-left: 15px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 15px;
  border-radius: 2px;
  :hover {
    background-color: #999;
    color: #fff;
  }
`

export const AdvanceMainInfoDanger = styled(Button)`
  /* border: 1px solid ${props => props.theme.danger}; */
  color: #fff;
  background-color: #EC0811;
  width: 90px;
  height: 34px;
  line-height: 34px;
  margin-left: 5px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 14px;
  border-radius: 4px;
  :hover {
    background-color: ${props => props.theme.danger};
    color: #fff;
  }
`

export const AdvanceMainInfoTraslate = styled(Button)`
  /* border: 1px solid ${props => props.theme.danger}; */
  color: #fff;
  background-color: #0000B2;
  width: 90px;
  height: 34px;
  line-height: 34px;
  margin-left: 5px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 14px;
  border-radius: 4px;
  :hover {
    background-color: #3210F7;
    color: #fff;
  }
`

export const AdvanceMainInfoPause = styled(Button)`
  /* border: 1px solid ${props => props.theme.primary}; */
  color: #fff;
  background-color: #1890ff;
  width: 90px;
  height: 34px;
  line-height: 34px;
  margin-left: 5px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 14px;
  border-radius: 4px;
  :hover {
    background-color: ${props => props.theme.primary};
    color: #fff;
  }
`

export const AdvancePipes = styled.div`
  width: 100%;
  margin-top: 15px;
  display: flex;
  align-items: center;
`

export const AdvancePipesItem = styled.a`
  width: calc(100% / ${props => props.total});
  cursor: pointer;
  display: block;
  font-size: 12px;
  text-align: center;
  line-height: 30px;
  color: ${props =>
    props.status === 'Perdido' && props.pipe === 'deals'
      ? '#fff'
      : props.status === 'Ganado' && props.pipe === 'deals'
      ? '#fff'
      : props.completed
      ? '#fff'
      : props.statusPayment === 'Pago' && props.pipe === 'accounting' ? '#fff' : '#010101'};
  background-color: ${props =>
    props.status === 'Perdido' && props.pipe === 'deals'
      ? '#EC0811'
      : props.status === 'Ganado' && props.pipe === 'deals'
      ? '#04C70E'
      : props.completed
      ? '#04C70E'
      : props.statusPayment === 'Pago' && props.pipe === 'accounting' ? '#04C70E' : '#eaeaea'};
  height: 30px;
`

export const AdvancePipesItemDiv = styled.div`
  position: relative;
  width: 100%;
  text-align: center;
`

export const AdvancePipesItemText = styled.span`
  font-weight: 400;
  font-size: 13px;
`

export const AdvancePipesItemIcon = styled.span`
  width: 6px;
  height: 30px;
  position: absolute;
  left: 0;
  overflow: hidden;
  ::after {
    background-color: ${props =>
      props.status === 'Perdido' && props.pipe === 'deals'
        ? 'red'
        : props.status === 'Ganado' && props.pipe === 'deals'
        ? '#04C70E'
        : props.completed
        ? '#04C70E'
        : props.statusPayment === 'Pago' && props.pipe === 'accounting' ? '#04C70E' : '#eaeaea'};
    /* background: #08a742; */
    width: 21px;
    height: 21px;
    position: absolute;
    right: -7px;
    top: 4px;
    border-top: 3px solid #fff;
    border-right: 3px solid #fff;
    transform: scaleX(0.3) rotate(45deg);
    content: ' ';
    cursor: pointer;
  }
`

export const AdvancePipesStage = styled.span`
  font-size: 12px;
  text-align: left;
  color: #0b5fd7;
  display: block;
  font-weight: 400;
`

export const AdvanceMainItems = styled.ul`
  display: flex;
  align-items: center;
  margin-top: 15px;
`

export const AdvanceMainItem = styled.li`
  display: flex;
  align-items: center;
  padding-right: 8px;
  :nth-child(n + 2) {
    padding-left: 8px;
    border-left: 1px solid #ccc;
  }
`

export const AdvanceMainItemValue = styled.span`
  display: block;
  margin-left: 5px;
  font-size: 14px;
`

export const AdvanceMainItemIcon = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.7;
`

export const AdvanceMainItemCode = styled.a`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.7;
  margin-left: 5px;
  color: #0077e2;
  cursor: pointer;
  :hover {
    text-decoration: underline;
  }
`

export const AdvanceMainInfoAssesor = styled.div`
  display: flex;
  align-items: center;
  margin-right: 10px;
`

export const AdvanceMainInfoAssesorCircle = styled.div`
  width: 35px;
  height: 35px;
  line-height: 35px;
  border-radius: 50%;
  background-color: #3b444c;
  color: #fff;
  font-size: 14px;
  text-transform: uppercase;
  font-weight: 500;
  text-align: center;
`

export const AdvanceMainInfoAssesorUser = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 10px;
`

export const AdvanceMainInfoAssesorNames = styled.h5`
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  line-height: 1.3;
`

export const AdvanceMainInfoAssesorPosition = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #919AA2;
  line-height: 1.3;
`
