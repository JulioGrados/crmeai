import styled from 'styled-components'
import { Box } from '../base'

export const PopContent = styled.div`
  position: fixed;
  width: 350px;
  height: 120px;
  float: left;
  left: 0;
  bottom: ${props => props.type === 'charge' ? '150px' : '10px'};
  display: flex;
  box-shadow: 0px 1px 1px 0px rgb(0 0 0 / 16%);
  border: 1px solid #dfdfdf;
`

export const PopBox = styled(Box)`
  cursor: pointer;
  padding: 15px;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 9;
`

export const BoxCircle1 = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 2px solid ${props => props.type === 'charge' ? '#FF9B28' : '#04C70E'};
  text-align: center;
  line-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const BoxCircle2 = styled.div`
  width: 40px;
  height: 40px;
  margin: 0 auto;
  border-radius: 50%;
  border: 2px solid ${props => props.type === 'charge' ? '#FF9B28' : '#04C70E'};
  text-align: center;
  line-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const PopDiv = styled.div`
  width: calc(100% - 75px);
`

export const PopTitle = styled.h3`
  font-size: 17px;
  font-weight: 600;
  margin: 0;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
  overflow: hidden;
`

export const PopItem = styled.div`
  display: flex;
  align-items: center;
`

export const PopItemName = styled.h5`
  font-size: 13px;
  font-weight: 400;
  margin: 0;
  line-height: 1.5;
`

export const PopItemText = styled.span`
  display: inline-block;
  margin-left: 5px;
  font-size: 13px;
  line-height: 1.5;
`

export const PopClose = styled.div`
  position: absolute;
  right: 5px;
  top: 5px;
  display: flex;
  align-items: center;
  width: 15px;
  height: 15px;
  z-index: 10;
`
