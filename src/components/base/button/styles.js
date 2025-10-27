import styled from 'styled-components'

export const ButtonStyled = styled.button`
  border: none;
  width: 100%;
  height: 40px;
  background-color: ${props => props.theme.primary};
  font-size: 13px;
  text-transform: uppercase;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
`

export const ButtonForm = styled(ButtonStyled)`
  /* margin-top: 20px; */
  font-family: 'Montserrat', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${props => props.disabled && '#51abfb'};
  width: auto;
  height: ${props => props.small ? '36px' : '39px'};
  padding: ${props => props.small ? '0 22px' : '0 50px'};
  font-size: ${props => props.small ? '13px' : '15px'};
  font-weight: 500;
  text-transform: capitalize;
  margin-left: 5px;
  border: 0;
  border-radius: 2px;
  :hover {
    background-color: #0084fd;
  }
`

export const ButtonFormWhite = styled(ButtonForm)`
  background-color: #fff;
  border: 1px solid #cccccc;
  color: #010101;
  :hover {
    background-color: #cccccc;
  }
`

export const ButtonFormIcon = styled(ButtonForm)`
  width: 35px;
  line-height: 35px;
  text-align: center;
  line-height: 35px;
  background-color: #fff;
  border: 1px solid #cccccc;
  margin-left: 0;
  margin-top: 15px;
  :hover {
    background-color: #cccccc;
  }
`
