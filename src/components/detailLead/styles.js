import styled, { css } from 'styled-components'

export const Pipe = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
`

export const PipeBody = styled.div`
  /* margin-top: 20px; */
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px;
`

export const PipeBodyEvents = styled.div`
  width: calc(100% - 320px);
  padding-right: 20px;
  margin-top: 20px;
  overflow-y: scroll;
  overflow-x: hidden;
  position: relative;
  /* ${props =>
    props.isBodyEventDialog &&
    css`
      overflow-y: hidden;
    `} */
`
