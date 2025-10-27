import styled from 'styled-components'

export const Leads = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 700px;
  overflow-y: scroll;
  padding-right: 10px;
`

export const Lead = styled.a`
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  padding: 10px;
  border: 1px solid #e8e8e8;
  box-shadow: 0px 1px 1px 0px rgb(208, 208, 208);
  margin-left: 8px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 6px;
  :hover {
    background-color: #F1F3F8;
  }
`

export const LeadHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const LeadName = styled.h4`
  margin: 0;
  color: #4A4A4A;
  text-align: left;
  font-size: 15px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: calc(100% - 18px);
  overflow: hidden;
`

export const LeadBody = styled.div`
  padding: 4px 0;
  width: 100%;
`

export const LeadInfo = styled.span`
  display: block;
  font-size: 12px;
  color: #5A6671;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
  overflow: hidden;
  line-height: 1.6;
`

export const LeadFooter = styled.div`
  display: flex;
  justify-content: space-between;
`

export const LeadFooterTime = styled.div`
  display: flex;
  align-items: center;
`

export const LeadFooterTimeAssessor = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  color: #fff;
  background-color: #3b444c;
  font-size: 8px;
  text-transform: uppercase;
  font-weight: 400;
  text-align: center;
  line-height: 16px;
`

export const LeadFooterTimeText = styled.span`
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
  color: #5A6671;
  margin-left: 4px;
`

export const LeadFooterStatus = styled.div`
  display: flex;
`

export const LeadDate = styled.p`
  font-weight: 400;
  margin: 0;
  text-align: left;
  font-size: 13px;
`

export const LeadAlert = styled.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  line-height: 16px;
  text-align: center;
  color: #fff;
  background-color: ${props =>
    props.type === 'warning'
      ? '#fedf5c'
      : props.type === 'success'
      ? '#098508'
      : '#d0021b'};
`

export const FormItemFlex = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const FormTitle = styled.h3`
  font-size: 13px;
  margin: 0px 0px 15px 0px;
  text-transform: uppercase;
  font-weight: 500;
  color: #9013fe;
`
