import styled, { css } from 'styled-components'

export const ModalItem = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: 0;
  visibility: hidden;
  transform: scale(1.1);
  transition: visibility 0s linear 0.25s, opacity 0.25s 0s, transform 0.25s;
  z-index: 1;
  ${props =>
    props.visible &&
    css`
      opacity: 1;
      visibility: visible;
      transform: scale(1);
      transition: visibility 0s linear 0s, opacity 0.25s 0s, transform 0.25s;
    `}
`

export const ModalContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  /* padding: 20px; */
  /* border-left: 4px solid #f5a623; */
  width: 90%;
  max-height: 90%;
  overflow-y: scroll;
`

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: #fff;
  box-shadow: 1px 1px 1px 0px rgba(0,0,0,.1);
`

export const ModalTitle = styled.h3`
  font-size: 18px;
  margin: 0;
  font-weight: 600;
  color: #010101;
  line-height: initial;
`

export const ModalClose = styled.a`
  cursor: pointer;
  line-height: initial;
  display: flex;
  :hover {
    transform: scale(1.3);
  }
`
