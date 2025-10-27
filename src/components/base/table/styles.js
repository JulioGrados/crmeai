import styled from 'styled-components'

export const TableStyled = styled.table`
  background-color: #fff;
  width: 100%;
  border-collapse: collapse;
  border: 0px;
`

export const TableHead = styled.tr`
  background-color: #B9DEFF;
`

export const TableHeadTh = styled.th`
  padding: 10px 5px;
  font-size: 14px;
  font-weight: 400;
  :first-child  {
    border-left: 1px solid #B9DEFF;
  }
  :last-child {
    border-right: 1px solid #B9DEFF;
  }
`

export const TableBodyTd = styled.td`
  padding: 10px 5px;
  border-bottom: 1px solid #e5e5e5;
  text-align: center;
  font-size: 13px;
  vertical-align: middle;
  display: table-cell;
  :first-child  {
    border-left: 1px solid #e5e5e5;
  }
  :last-child {
    border-right: 1px solid #e5e5e5;
  }
`

export const TableBodyEvent = styled.a`
  color: #0077e2;
  font-weight: 400;
  cursor: pointer;
`

export const PaginationStyled = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
  margin-top: 20px;
`

export const PaginationItem = styled.div`
  margin: 0 5px;
  height: 30px;
  width: 30px;
  flex-shrink: 0;
  text-align: center;
  vertical-align: middle;
  background-color: #fff;
  border: 1px solid ${props => (props.selected ? '#0077e2' : '#d9d9d9')};
  color: ${props => (props.selected ? '#0077e2' : '#676767')};
  font-weight: ${props => (props.selected ? '500' : '300')};
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
  :hover {
    border: 1px solid ${props => (props.disabled ? '#d9d9d9' : '#0077e2')};
  }
`

export const PaginationItemText = styled.a`
  font-size: 13px;
`
