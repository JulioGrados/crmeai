import { useState } from 'react'
import {
  CourseItem,
  CourseItemName,
  CourseItemText,
  CourseItemLink,
  CourseItemTextBold
} from './styles'
import { FormBody } from '../base/form/styles'
import { MEDIA_PATH } from 'utils/files/path'

export const CourseInfo = ({ onSuccess, course }) => {
  return (
    <FormBody>
      <CourseItem>
        <CourseItemName>
          Nombre:
        </CourseItemName>
        <CourseItemText>
          {course.name}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Descripción:
        </CourseItemName>
        <CourseItemText>
          {course.descriptionGeneral}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Convenio:
        </CourseItemName>
        <CourseItemText>
          {course.agreement.institution}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Horas academicas:
        </CourseItemName>
        <CourseItemText>
          {course.academicHours}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Número de sesiones:
        </CourseItemName>
        <CourseItemText>
          {course.lessons.length}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          ¿Tiene foro?:
        </CourseItemName>
        <CourseItemText>
          {course.isForo ? 'No' : 'Sí'}
        </CourseItemText>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Brochure:
        </CourseItemName>
        <CourseItemLink href={MEDIA_PATH + course.brochure} target="_blank">
          {MEDIA_PATH + course.brochure}
        </CourseItemLink>
      </CourseItem>
      <CourseItem>
        <CourseItemName>
          Profesor(es):
        </CourseItemName>
        {course.teachers.map(teacher => (
          <CourseItemText><CourseItemTextBold>{teacher.names}. </CourseItemTextBold> {teacher.description}</CourseItemText>
        ))}
      </CourseItem>
    </FormBody>
  )
}
