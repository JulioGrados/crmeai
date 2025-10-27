import styled from 'styled-components'

export const FormTextarea = styled.textarea`
  width: 100%;
  font-size: 14px;
  font-weight: 400;
  background: #fff;
  padding: 5px 10px;
  font-family: 'Montserrat', sans-serif;
  border: 1px solid #cbcccd;
  background-color: ${props => (props.isSimple ? '#FFF' : '#fffcdb')};
  color: ${props => (props.isSimple ? '#010101' : '#747678')};
  ::placeholder {
    font-weight: 300;
    font-size: 14px;
    font-family: 'Montserrat', sans-serif;
  }
  :focus {
    outline: none;
    border: 1px solid ${props => props.theme.primary};
  }
`
