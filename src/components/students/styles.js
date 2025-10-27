import styled, { css } from 'styled-components'
import { Input } from '../base'
import { ButtonStyled } from '../base/button/styles'

export const StudentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 12px 0px 12px;
  border-top: 1px solid #e5e5e5;
  background-color: #fff;
  flex-shrink: 0;
  ${props =>
    props.footer &&
    css`
      padding: 10px 0 0 0;
    `}
`

export const StudentHeaderTitle = styled.h3`
  margin: 0;
  text-align: left;
  font-weight: 600;
  font-size: 17px;
  /* ${props =>
    props.isSide &&
    css`
      color: #010101;
      text-transform: capitalize;
      font-weight: 400;
    `} */
`

export const StudentHeaderMount = styled.span`
  display: flex;
  font-weight: 600;
  font-size: 17px;
`

export const StudentHeaderAdd = styled.a`
  cursor: pointer;
  :hover {
    transform: scale(1.2);
  }
`

export const StudentInfoBody = styled.ul`
  background-color: '#fff';
  padding: 12px;
  /* ${props =>
    props.isSide &&
    css`
      padding: 0 5px 5px 5px;
    `} */
`

export const StudentInfoBodyItem = styled.li`
  display: flex;
  width: 100%;
  /* line-height: 20px; */
  position: relative;
  :nth-child(n + 2) {
    margin-top: 12px;
  }
`

export const StudentInfoBodyItemCourse = styled.h5`
  width: 70%;
  font-size: 14px;
  margin: 0;
  font-weight: 300;
  padding-right: 5px;
  text-align: left;
`

export const StudentInfoBodyItemPrice = styled.span`
  width: 30%;
  display: block;
  font-size: 16px;
  text-align: right;
`

export const StudentInfoBodyUsers = styled.ul`
  display: flex;
  flex-direction: column;
`

export const StudentInfoBodyUserEdit = styled.a`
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
  display: block;
  :hover {
    background-color: #cccccc;
  }
`
export const StudentInfoBodyUser = styled.li`
  background-color: #fff;
  padding: 10px;
  border: 1px solid #e5e5e5;
  position: relative;
  /* :hover ${StudentInfoBodyUserEdit} {
    display: block;
  } */
  :nth-child(n + 2) {
    margin-top: 15px;
  }
`

export const StudentInfoBodyUserData = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`

export const StudentInfoBodyUserIcon = styled.div`
  width: 12px;
  height: 22px;
  line-height: 22px;
`

export const StudentInfoBodyUserContent = styled.div`
  width: calc(100% - 12px);
  font-size: 13px;
  margin-left: 8px;
`

export const StudentInfoBodyUserText = styled.span`
  width: calc(100% - 12px);
  font-size: 13px;
  margin-left: 8px;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  font-weight: 400;
`

export const StudentInfoBodyCourseText = styled.span`
  text-decoration: underline;
  color: #0077e2;
  display: inline-block;
  :hover {
    cursor: pointer;
    transform: scale(1.02);
  }
`

export const StudentInfoBodyUserTextSmall = styled.span`
  font-size: 11px;
`

export const StudentInfoBodyUserTitle = styled.span`
  font-size: 13px;
  font-weight: bold;
`

export const StudentInfoBodyItemValue = styled(StudentInfoBodyItemCourse)`
  font-weight: 500;
`

export const StudentInfoBodyItemTotal = styled(StudentInfoBodyItemPrice)`
  font-weight: 500;
  color: #4a4a4a;
`

export const StudentInfoBodyText = styled.p`
  margin: 15px 0 0 0;
  font-size: 12px;
  line-height: 1.7;
`

export const StudentInfoBodyItemInput = styled(Input)`
  width: calc(100% - 30px);
`

export const StudentInfoBodyItemInputResult = styled(Input)`
  border-top: 0px;
  border-left: 0px;
  border-right: 0px;
  border-bottom: 1px solid #d0d0d0;
  padding-bottom: 5px;
  padding-left: 5px;
  font-size: 12px;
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

export const StudentInfoBodyItemSearch = styled.a`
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

export const StudentInfoBodyItemName = styled.h5`
  width: 30%;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: #4a4a4a;
  text-align: left;
  padding-right: 5px;
`

export const StudentInfoBodyItemText = styled.div`
  display: block;
  width: 70%;
  font-size: 13px;
  text-align: left;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

export const StudentInfoBodyItemTextExtra = styled.span`
  display: inline-block;
  margin-left: 5px;
  color: #4a4a4a;
  font-size: 12px;
`

export const StudentInfoBodyPlus = styled.a`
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

export const StudentInfoBodyCourseEditBox = styled.div`
  background-color: #fff;
  padding: 0 10px 10px 10px;
  border: 1px solid #e5e5e5;
  width: 100%;
`

export const StudentInfoBodyCourseEditItem = styled.div`
  margin-top: 15px;
`

export const StudentInfoBodyCourseName = styled.h3`
  font-size: 13px;
  font-weight: 500;
  margin: 0;
  text-align: left;
`

export const StudentInfoBodyCourseInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3px;
`

export const StudentInfoBodyCoursePrice = styled.span`
  display: block;
  width: 29%;
  font-size: 12px;
`

export const StudentInfoBodyCourseCertificate = styled.span`
  display: block;
  width: 69%;
  font-size: 12px;
`

export const StudentButtons = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  margin-top: 15px;
`

export const StudentButtonsCouseEdit = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const StudentInfoHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const StudentInfoHeaderName = styled.div`
  display: flex;
  align-items: center;
`

export const StudentInfoHeaderNameText = styled.span`
  display: block;
  margin-left: 8px;
  font-size: 14px;
  font-weight: 500;
`

export const StudentInfoHeaderMount = styled.span`
  display: block;
  font-size: 14px;
  font-weight: 500;
`

export const StudentInfoHeaderEdit = styled.a`
  display: block;
  cursor: pointer;
  :hover {
    transform: scale(1.2);
  }
`

export const StudentInfoTitle = styled.h4`
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  margin: 5px 0;
`

export const StudentInfoBtns = styled.div`
  display: flex;
  margin-top: 20px;
  align-items: middle;
  justify-content: space-between;
  width: 100%;
`

export const StudentInfoBtnsDelete = styled.a`
  width: 45%;
  height: 35px;
  line-height: 35px;
  border: 1px solid #cb484b;
  color: #cb484b;
  font-weight: 500;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  :hover {
    background-color: #cb484b;
    color: #fff;
  }
`

export const StudentInfoBtnClose = styled.a`
  width: 45%;
  height: 35px;
  line-height: 35px;
  border: 1px solid #0077e2;
  color: #0077e2;
  font-weight: 500;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  :hover {
    background-color: #0077e2;
    color: #fff;
  }
`

export const StudentInfoBtnSave = styled.button`
  width: 48%;
  height: 35px;
  border: 0;
  background-color: #0077e2;
  color: #fff;
  font-weight: 500;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  :hover {
    background-color: #0055a2;
  }
`

export const StudentInfoBtnSaveText = styled.span`
  display: block;
  margin-left: 5px;
`

export const StudentInfoBtnCancel = styled.a`
  width: 48%;
  height: 35px;
  line-height: 35px;
  background-color: #aaa;
  color: #fff;
  font-weight: 500;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  :hover {
    background-color: #999;
  }
`

export const StudentInfoBtnItemDelete = styled.button`
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #cb484b;
  width: 30%;
  text-align: center;
  border: 0;
  :hover {
    text-decoration: underline;
  }
`

export const StudentInfoBtnItemCancel = styled.button`
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #aaa;
  width: 30%;
  text-align: center;
  border: 0;
  :hover {
    text-decoration: underline;
  }
`

export const StudentInfoBtnItemSave = styled.button`
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #0077e2;
  width: 30%;
  text-align: center;
  border: 0;
  :hover {
    text-decoration: underline;
  }
`

export const ModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  display: flex;
  :hover {
    text-decoration: underline;
  }
`

export const CourseItem = styled.div`
  margin-bottom: 10px;
`

export const CourseItemName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 6px 0;
`

export const CourseItemText = styled.p`
  font-size: 13px;
  margin: 0;
`

export const CourseItemLink = styled.a`
  margin: 0;
  font-size: 13px;
  :hover {
    text-decoration: underline;
  }
`

export const CourseItemTextBold = styled.span`
  font-weight: 600;
`
