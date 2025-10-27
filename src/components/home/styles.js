import styled, { css } from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  width: 100%;
`

export const HomeTitleContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-left: 15px;
`

export const HomeTitle = styled.h3`
  font-size: 18px;
  margin: 0;
`

export const HomeText = styled.p`
  margin: 0;
`

export const PipesList = styled.div`
  display: flex;
  align-content: flex-start;
  flex-wrap: wrap;
`

export const Pipe = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.5);
  width: 200px;
  height: 150px;
  padding: 35px 0px;
  position: relative;
  margin-right: 15px;
  cursor: pointer;
`

export const PipeName = styled.h4`
  font-size: 16px;
  margin: 5px 0px 0px 0px;
  text-align: center;
`

export const PipeText = styled.p`
  text-align: center;
  margin: 0px;
`

export const PipeNotification = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  ${({ alert }) =>
    alert &&
    css`
      background-color: #d0021b;
      width: 48px;
      height: 25px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0px 6px;
      line-height: 25;
    `}
`

export const PipeNumber = styled.div`
  font-weight: 400;
  color: #fff;
`
