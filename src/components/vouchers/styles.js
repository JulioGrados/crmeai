import { Input } from '../base'
import styled from 'styled-components'

export const ModalEvent = styled.div`
  width: 100%;
  cursor: pointer;
  transform-origin: left;
  :hover {
    text-decoration: underline;
  }
`

export const SearchInput = styled(Input)`
  width: calc(100% - 30px);
  height: 32px;
`

export const SerachBtn = styled.div`
  width: 30px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0077E2;
  border: 1px solid #0077E2;
  cursor: pointer;
  :hover {
    background-color: #02549E;
    border: 1px solid #02549E;
  }
`
