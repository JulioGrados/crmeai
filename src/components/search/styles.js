import styled from 'styled-components'
import { Box, Button, Input } from '../base'

export const SearchTitle = styled.h2`
  margin: 0;
  text-align: center;
  font-size: 38px;
  font-weight: 600;
`

export const SearchDiv = styled.div`
  width: 750px;
  height: 62px;
  border: 1px solid #fff;
  box-shadow: 1px 1px 1px 0px rgba(0, 0, 0, .2);
  display: flex;
  align-items: center;
  margin: 50px auto 0px auto;
  padding: 0px 15px 0px 25px;
  background-color: #fff;
  position: relative;
  border-radius: 2px;
`

export const SearchFilter = styled.div`
  width: 100%;
`

export const SearchFilterItem = styled.div`
  width: 100%;
`

export const SearchFilterItemTitle = styled.h4`
  font-size: 20px;
  font-weight: 400;
  margin: 0 0 10px 0;
`

export const SearchFilterItemInputs = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
`

export const SearchFilterItemInput = styled(Input)`
  width: 22%;
  height: 35px;
`

export const SearchFilterAction = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 10px;
  :hover { 
    transform: scale(1.02);
  }
`

export const SearchFilterActionButton = styled(Button)`
  width: 22%;
`

export const SearchMessage = styled.p`
  width: 100%;
  text-align: center;
  font-size: 18px;
  font-weight: 400;
`

export const SearchDivIcon = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 25px;
  line-height: 71px;
`

export const SearchDivInput = styled.input`
  width: calc(100% - 150px);
  height: 100%;
  border-top: 0px;
  border-left: 0px;
  border-right: 0px;
  border-bottom: 0px;
  font-size: 20px;
  font-weight: 300;
  padding-left: 40px;
  font-family: 'Montserrat', sans-serif;
  ::placeholder {
    font-size: 20px;
  }
  :focus {
    outline: none;
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: none;
  }
`

export const SearchDivButton = styled.a`
  cursor: pointer;
  background-color: #0077E2;
  width: 150px;
  height: 42px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  text-align: center;
  line-height: 42px;
  border-radius: 2px;
  :hover {
    background-color: #0559A4;
  }
`

export const ListSearchStyledTitle = styled.h3`
  font-weight: 500;
  font-size: 20px;
  margin: 15px 0 0 0;
`

export const ListSearchStyled = styled.ul`
  margin: 20px 0;
  display: flex;
  flex-direction: column;
`

export const ItemSearcStyled = styled(Box)`
  margin-bottom: 12px;
  padding: 12px;
  cursor: pointer;
  border: 1px solid #fff;
  :hover {
    background-color: #eff5ff;
    border: 1px solid #d0d0d0;
    box-shadow: 0px 0px 0px 0px rgb(208, 208, 208);
  }
`

export const ItemsSearchNames = styled.h4`
  font-size: 17px;
  font-weight: 500;
  margin: 0px;
  text-align: left;
`

export const ItemsSearchInfo = styled.div`
  display: flex;
  align-items: center;
  margin-top: 5px;
`

export const ItemsSearchInfoItem = styled.div`
  display: flex;
  align-items: center;
  margin-right: 12px;
`

export const ItemsSearchInfoItemName = styled.span`
  display: inline-block;
  margin-right: 5px;
  font-size: 14px;
  font-weight: 500;
`

export const ItemsSearchDatesText = styled.span`
  font-size: 14px;
  margin-top: 5px;
  display: block;
`

export const ItemsSearchInfoItemText = styled.span`
  display: inline-block;
  font-size: 14px;
`

export const ItemsSearchInfoExtra = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 6px;
  padding: 10px;
  background-color: #ffe8aa;
`
