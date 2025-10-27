import styled from 'styled-components'

import { Input } from '../base'

export const SelectCourseItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  :nth-child(n + 2) {
    margin-top: ${props => props.total > 0 && '10px'};
  }
`

export const SelectContainer = styled.div`
  width: ${props => (props.total > 1 ? '94%' : '100%')};
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 30px;
`

export const SelectPlussItem = styled.span`
  display: block;
  font-weight: 400;
  font-size: 12px;
  text-align: left;
  color: #0077e2;
  cursor: pointer;
  line-height: 1.7;
  width: auto;
  :hover {
    text-decoration: underline;
  }
`

export const PlusChangePrice = styled(Input)`
  width: 20%;
  text-align: center;
`

export const SelectCourseStyled = styled.div`
  width: ${props => (props.course ? '80%' : '100%')};
`

export const ModalEvent = styled.div`
  width: auto;
  cursor: pointer;
  transform-origin: left;
  :hover {
    text-decoration: underline;
  }
`
