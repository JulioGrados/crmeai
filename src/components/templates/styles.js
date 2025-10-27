import { Button, Box, Input } from '../base'

import styled from 'styled-components'

export const HeaderTemplate = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const HeaderTemplateTitle = styled.h1`
  margin: 0;
  text-align: left;
  font-size: 22px;
  text-transform: uppercase;
`

export const HeaderTemplateActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`

export const HeaderTemplateSearch = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`

export const HeaderTemplateBtn = styled(Button)`
  width: auto;
  background-color: #fff;
  padding: 0 25px;
  border: 1px solid #d4d4d4;
  margin-left: 10px;
  color: #010101;
  font-family: 'Montserrat', sans-serif;
  text-transform: capitalize;
  font-weight: 400;
  font-size: 14px;
  :hover {
    background-color: #d4d4d4;
  }
`

export const HeaderTemplateBtnColor = styled(Button)`
  width: auto;
  background-color: #0077e2;
  padding: 0 25px;
  border: 0;
  margin-left: ${(props) => props.left ? '0px' : '10px'};
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  text-transform: capitalize;
  font-weight: 400;
  font-size: 14px;
  :hover {
    background-color: #00519a;
  }
`

export const HeaderTemplateInput = styled.input`
  width: 250px;
  height: 40px;
  font-size: 13px;
  font-weight: 300;
  background: #fff;
  padding: 5px 10px;
  font-family: 'Montserrat',sans-serif;
  border: 1px solid #cbcccd;
`

export const BodyTemplate = styled(Box)`
  margin: 30px 0px;
`

export const BodyTemplateTitle = styled.h2`
  margin: 0 0 20px 0px;
  text-align: left;
  font-size: 22px;
  border-bottom: 1px solid #010101;
  font-weight: 400;
`

export const BodyTemplateList = styled.div`
  margin: 30px 0px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`

export const BodyTemplateItem = styled(Box)`
  width: 32%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-bottom: 15px;
`

export const BodyTemplateItemTitle = styled.h4`
  margin: 0;
  text-align: center;
  font-size: 17px;
  font-weight: 500;
`

export const BodyTemplateItemText = styled.p`
  margin: 15px 0;
  text-align: center;
`

export const BodyTemplateItemActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const BodyTemplateItemAction = styled.span`
  font-size: 13px;
  color: #113feb;
  cursor: pointer;
  :hover {
    transform: scale(1.01);
  }
`

export const PreviewStyled = styled.div`
  border: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`

export const PreviewHeader = styled.div`
  background-color: #edf1f7;
  padding: 15px;
  text-align: left;
  font-weight: 500;
`

export const PreviewBodyItem = styled.div`
  padding: 12px;
  border: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
`

export const PreviewBodyItemTitle = styled.h4`
  font-size: 15px;
  font-weight: 400;
  margin: 0 15px 0 0;
`

export const PreviewBodyItemTitleWidth = styled(PreviewBodyItemTitle)`
  width: 15%;
  text-align: left;
`

export const PreviewBodyItemContent = styled.div`
  font-size: 13px;
`

export const PreviewBodyItemContentWidth = styled(PreviewBodyItemContent)`
  width: 84%;
`

export const PreviewFooter = styled.div`
  margin: 20px 20px 20px 0;
  display: flex;
  justify-content: flex-end;
`

export const PreviewFooterBtn = styled(Button)`
  width: auto;
  background-color: #fff;
  padding: 0 25px;
  border: 1px solid #d4d4d4;
  margin-left: 10px;
  color: #010101;
  font-family: 'Montserrat', sans-serif;
  text-transform: capitalize;
  font-weight: 400;
  font-size: 14px;
  :hover {
    background-color: #d4d4d4;
  }
`

export const PreviewFooterBtnColor = styled(Button)`
  width: auto;
  background-color: #0077e2;
  padding: 0 25px;
  border: 0;
  margin-left: 10px;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  text-transform: capitalize;
  font-weight: 400;
  font-size: 14px;
  :hover {
    background-color: #00519a;
  }
`

export const TableInputDate = styled(Input)`
  width: 140px;
`

export const TableSelectCourse = styled.div`
  width: 250px;
  margin: 0 auto;
`

export const VariablePlus = styled.a`
  margin-top: 5px;
  padding: 5px;
  font-size: 13px;
  text-align: center;
  display: block;
  border: 1px dashed #cbcccd;
  cursor: pointer;
`

export const VariableList = styled.div`
  display: flex;
  flex-direction: column;
`

export const VariableItem = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
`

export const VariableItemInfo = styled.div`
  padding-right: 10px;
  display: flex;
  width: calc(100% - 20px);
  align-items: center;
`

export const VariableItemTrash = styled.a`
  text-align: center;
`
