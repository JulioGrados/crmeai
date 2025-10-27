import styled, { css } from 'styled-components'
import { Input } from '../base'

export const LeadHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  flex-shrink: 0;
  padding: ${props => (props.accounting ? '0px' : '12px 12px 0 12px')};
`

export const LeadHeaderTitle = styled.h3`
  margin: 0;
  text-align: left;
  font-weight: ${props => (props.accounting ? '500' : '600')};
  font-size: ${props => (props.accounting ? '16px' : '17px')};
  color: #010101;
  /* ${props =>
    props.isSide &&
    css`
      color: #010101;
      text-transform: capitalize;
      font-weight: 400;
    `} */
`

export const LeadHeaderEdit = styled.div`
  cursor: pointer;
  :hover {
    transform: scale(1.2);
  }
`

export const LeadInfoBody = styled.ul`
  background-color: #fff;
  padding: ${props => (props.accounting ? '0px' : '12px 12px 12px 12px')};
  ${props =>
    props.background &&
    css`
      margin-top: 2px;
      margin-bottom: 15px;
      background-color: #edf1f7;
    `}
`

export const LeadInfoBodyText = styled.p`
  margin: 0;
  font-size: ${props => (props.accounting ? '14px' : '12px')};
  line-height: 1.7;
`

export const LeadInfoBodyPart = styled.div`
  margin-top: 12px;
  ${props =>
    props.accounting &&
    css`
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    `}
`

export const LeadInfoBodyItem = styled.li`
  display: flex;
  width: ${props => (props.accounting ? '49%' : '100%')};
  line-height: 20px;
  position: relative;
  :nth-child(n + 2) {
    margin-top: ${props => (props.accounting ? '0px' : '12px')};
  }
`

export const LeadInfoBodyItemLarge = styled.div`
  width: 100%;
  ${props =>
    props.accounting &&
    css`
      display: flex;
      justify-content: space-between;
    `}
`

export const LeadInfoBodyItemTitle = styled.h4`
  font-size: 13px;
  font-weight: 500;
  margin: 10px 0 0 0;
`

export const LeadInfoBodyItemBill = styled.div`
  display: flex;
  width: 100%;
`

export const LeadInfoBodyItemInput = styled(Input)`
  width: calc(100% - 30px);
`

export const LeadInfoBodyItemInputResult = styled(Input)`
  border-top: 0px;
  border-left: 0px;
  border-right: 0px;
  border-bottom: 1px solid #d0d0d0;
  padding-bottom: 5px;
  padding-left: 5px;
  font-size: 12px;
  display: block;
  width: ${props => (props.accounting ? '49%' : '100%')};
  :focus {
    outline: none;
    border-top: 0px;
    border-left: 0px;
    border-right: 0px;
    border-bottom: 1px solid #d0d0d0;
  }
  ::placeholder {
    font-size: 13px;
  }
`

export const LeadInfoBodyItemInputResultDni = styled(Input)`
  border-top: 0px;
  border-left: 0px;
  border-right: 0px;
  border-bottom: 1px solid #d0d0d0;
  font-weight: 600;
  padding-bottom: 5px;
  padding-left: 5px;
  font-family: 'Lucida Console', 'Courier New', monospace;
  font-size: 15px;
  display: block;
  width: ${props => (props.accounting ? '49%' : '100%')};
  :focus {
    outline: none;
    border-top: 0px;
    border-left: 0px;
    border-right: 0px;
    border-bottom: 1px solid #d0d0d0;
  }
  ::placeholder {
    font-size: 13px;
  }
`

export const LeadInfoBodyItemSearch = styled.a`
  width: 30px;
  height: 30px;
  text-align: center;
  line-height: 30px;
  background-color: #0077e2;
  cursor: pointer;
  :hover {
    background-color: #0084fd;
  }
`

export const LeadInfoBodyItemName = styled.h5`
  width: 30%;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: #4a4a4a;
  text-align: right;
  padding-right: 5px;
  ${props =>
    props.isComplete &&
    css`
      width: 100%;
      text-align: left;
    `}
`

export const LeadInfoBodyItemText = styled.div`
  display: block;
  width: 70%;
  font-size: 13px;
  text-align: left;
  ${props =>
    props.isComplete &&
    css`
      width: 100%;
    `}
`

export const LeadInfoBodyItemTextSpace = styled.div`
  display: block;
  width: 70%;
  font-size: 13px;
  text-align: left;
  margin-left: 3px;
  ${props =>
    props.isComplete &&
    css`
      width: 100%;
    `}
`

export const LeadInfoBodyItemTextExtra = styled.span`
  display: inline-block;
  margin-left: 5px;
  color: #4a4a4a;
  font-size: 12px;
`

export const LeadInfoBodyItemCourse = styled.h5`
  width: 75%;
  font-size: 13px;
  margin: 0;
  font-weight: 300;
  padding-right: 5px;
  text-align: left;
`

export const LeadInfoBodyItemValue = styled(LeadInfoBodyItemCourse)`
  font-weight: 500;
`

export const LeadInfoBodyItemPrice = styled.span`
  width: 25%;
  display: block;
  font-size: 13px;
  text-align: right;
`

export const LeadInfoBodyPlus = styled.a`
  display: block;
  font-weight: 500;
  font-size: 12px;
  text-align: left;
  color: #0077e2;
  cursor: pointer;
  line-height: 1.7;
  width: auto;
  margin-top: 5px;
  :hover {
    text-decoration: underline;
  }
`

export const LeadInfoBodyCoursePlus = styled.a`
  display: block;
  font-weight: 500;
  font-size: 12px;
  text-align: center;
  border: 1px dashed #0077e2;
  color: #0077e2;
  cursor: pointer;
  line-height: 1.7;
  width: auto;
  padding: 5px 0;
  margin-top: 10px;
  :hover {
    text-decoration: underline;
  }
`

export const LeadInfoBodyCourses = styled.div`
  display: flex;
  flex-direction: column;
`

export const LeadInfoBodyCourseEdit = styled.a`
  cursor: pointer;
  position: absolute;
  right: 10px;
  top: 10px;
  border: 1px solid #cccccc;
  text-align: center;
  padding: 3px 5px;
  background-color: #fff;
  font-size: 11px;
  font-weight: 500;
  display: none;
  :hover {
    background-color: #cccccc;
  }
`

export const LeadInfoBodyCourseEditBox = styled.div`
  background-color: #fff;
  padding: 0 10px 10px 10px;
  border: 1px solid #e5e5e5;
  width: 100%;
`

export const LeadInfoBodyCourseEditItem = styled.div`
  margin-top: 15px;
`

export const LeadInfoBodyCourse = styled.li`
  background-color: #fff;
  padding: 10px;
  border: 1px solid #e5e5e5;
  position: relative;
  :hover ${LeadInfoBodyCourseEdit} {
    display: block;
  }
  :nth-child(n + 2) {
    margin-top: 15px;
  }
`

export const LeadInfoBodyCourseName = styled.h3`
  font-size: 13px;
  font-weight: 500;
  margin: 0;
  text-align: left;
`

export const LeadInfoBodyCourseInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3px;
`

export const LeadInfoBodyCoursePrice = styled.span`
  display: block;
  width: 100%;
  font-size: 12px;
`

export const LeadInfoBodyCourseCertificate = styled.span`
  display: block;
  width: 100%;
  font-size: 12px;
`

export const LeadInfoBodyItemTotal = styled(LeadInfoBodyItemPrice)`
  font-weight: 500;
  color: #4a4a4a;
`

export const LeadButtons = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  margin-top: 15px;
`

export const LeadButtonsCouseEdit = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`
