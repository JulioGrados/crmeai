import styled from 'styled-components'

export const EnrolItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 4px;
`

export const EnrolItemContent = styled.div`
  width: calc(100% - 10px);
  margin-left: 5px;
`

export const EnrolItemName = styled.span`
  font-size: 13px;
  display: block;
  font-weight: 500;
  padding-bottom: 3px;
`

export const EnrolItemAgreement = styled.span`
  font-size: 11px;
  display: block;
  font-weight: 400;
  padding-bottom: 3px;
`

export const EnrolItemStatus = styled.span`
  font-size: 12px;
  display: block;
  margin-top: 3px;
`
