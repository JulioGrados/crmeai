import styled from 'styled-components'

export const CompanyInfoAdd = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`

export const CompanyInfoAddText = styled.a`
  display: block;
  color: ${props => props.theme.primary};
  margin-top: 5px;
  font-size: 12px;
  font-weight: 400;
  cursor: pointer;
  :hover {
    text-decoration: underline;
  }
`
