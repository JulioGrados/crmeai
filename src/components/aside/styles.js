import styled from 'styled-components'

export const AsideMain = styled.aside`
  width: 56px;
  height: 100%;
  position: fixed;
  background-color: #031529;
  text-align: center;
`

export const AsideContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`

export const AsideContentTop = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const AsideFrame = styled.div`
  width: 100%;
  height: 56px;
  text-align: center;
  display: flex;
  align-items: center;
`

export const AsideLogo = styled.img`
  cursor: pointer;
  width: 35px;
  height: 35px;
  margin: 0 auto;
`

export const AsideList = styled.ul`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 10px 0;
`

export const AsideListLine = styled.div`
  width: 100%;
  height: 2px;
  margin: 5px 0;
  background-color: #fff;
`
