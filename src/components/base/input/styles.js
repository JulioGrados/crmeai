import styled, { css } from 'styled-components'

/* Input */
export const InputStyled = styled.input`
  width: 100%;
  height: 30px;
  font-size: 13px;
  font-weight: 300;
  background: #fff;
  padding: 5px 10px;
  font-family: 'Montserrat', sans-serif;
  border: 1px solid #cbcccd;
  ${props =>
      props.mobileCodePhone &&
      css`
        padding: 5px 10px 5px 50px;
      `}
    ::placeholder {
    font-weight: 300;
    font-size: 14px;
    font-family: 'Montserrat', sans-serif;
  }
  :focus {
    outline: none;
    border: 1px solid ${props => props.theme.primary};
  }

  ${props =>
    props.isGenerate &&
    css`
      background-color: #ccc;
      cursor: not-allowed;
    `}
`

export const FormElementMedio = styled.div`
  width: 50%;
`
