import styled from 'styled-components'
import { Input } from '../input'

export const UploadPreview = styled.div`
  width: 100%;
  height: ${props => (props.preview ? '95px' : '130px')};
  background-color: #d8d8d8;
  margin-bottom: ${props => (props.preview ? '0px' : '10px')};
  img {
    width: 100%;
    height: 100%;
  }
`

export const PrevienMultiple = styled.ul`
  display: flex;
  width: 100%;
`

export const PreviewMin = styled.img`
  width: 50px;
  height: 50px;
`

export const UploadButton = styled(Input)`
  background: #ccc;
  height: 30px;
  line-height: 30px;
  padding: 0px;
  border: 0px;
  outline: none;
  ::-webkit-file-upload-button {
    visibility: hidden;
    outline: none;
  }
  ::before {
    content: 'Subir ↑';
    text-align: center;
    display: inline-block;
    color: #010101;
    height: 30px;
    line-height: 30px;
    background: #ccc;
    outline: none;
    white-space: nowrap;
    -webkit-user-select: none;
    cursor: pointer;
    font-weight: 400;
    font-size: 13px;
    width: 100%;
  }
  :hover::before {
    background-color: #acaaaa;
    border: 0;
    outline: none;
  }
  :focus {
    outline: none;
    border: 0;
  }
`
