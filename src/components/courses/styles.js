import styled from 'styled-components'

export const CourseContent = styled.div`
  display: flex;
  flex-direction: column;
`

export const CourseSection = styled.div`
  margin-top: 10px;
`

export const CourseSectionTitle = styled.h2`
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 15px 0;
  border-bottom: 1px solid #010101;
`

export const CourseSectionItem = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 10px;
`

export const CourseSectionItemName = styled.span`
  width: 30%;
  text-align: left;
  display: block;
  font-weight: 400;
`

export const CourseSectionItemContent = styled.p`
  margin: 0;
  width: 70%;
  padding-left: 10px;
  text-align: left;
`
