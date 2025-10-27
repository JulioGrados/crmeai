import styled, { css } from 'styled-components'

export const FormStyled = styled.form`
  display: flex;
  flex-direction: column;
`

export const FormItemSection = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`

export const FormItemSectionLeft = styled.div`
  width: 25%;
`

export const FormItemSectionRight = styled.div`
  width: 74%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
`

export const FormItemSectionTwo = styled.div`
  width: 49%;
`

export const FormItemSectionThree = styled.div`
  width: 32%;
`

export const FormFooter = styled.div`
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 10px 20px;
  box-shadow: 1px 1px 1px 0px rgb(0 0 0 / 10%);
  border: 1.5px solid #E4E7F0;
`

export const ButtonFormButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`

export const FormFooterBetween = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`

export const FormBody = styled.div`
  padding: 20px;
  /* display: flex;
  align-items: flex-start; */
`

export const FormBodyLeft = styled.div`
  width: 60%;
  padding: 15px;
`

export const FormBodyRigth = styled.div`
  width: 40%;
  padding: 15px;
  border-left: 1px solid rgb(220, 221, 221);
`

export const FormItemText = styled.span`
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
`

export const FormItemAbsolute = styled.span`
  position: absolute;
  bottom: 0;
  left: 10px;
  font-size: 13px;
  line-height: 30px;
  font-weight: 400;
`

export const FormItemRelative = styled.div`
  position: relative;
`

export const Item = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: left;
  margin-bottom: 12px;
  ${props =>
    props.isInfoLead &&
    css`
      display: flex;
      margin-top: 12px;
      width: 100%;
      margin-bottom: 0px;
      flex-direction: initial;
      text-align: left;
    `}
  ${props =>
    props.row &&
    css`
      width: 50%;
      margin-right: 5px;
    `}
`

export const Label = styled.label`
  color: #747678;
  font-size: 12px;
  font-weight: 300;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 4px;
  ${props =>
    props.isInfoLead &&
    css`
      width: 30%;
      margin: 0;
      font-size: 13px;
      font-weight: 500;
      color: #4a4a4a;
      text-align: right;
      padding-right: 5px;
      text-transform: capitalize;
      margin-bottom: 0;
    `}
`
