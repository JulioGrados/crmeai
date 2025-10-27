import { useState, useEffect } from 'react'
import { LeadCourseForm } from './form'

import {
  LeadInfoBodyCourse,
  LeadInfoBodyCourseName,
  LeadInfoBodyCourseInfo,
  LeadInfoBodyCoursePrice,
  LeadInfoBodyCourseCertificate,
  LeadInfoBodyCourseEdit
} from '../leadEdit/styles'

import { useDeals } from '../../hooks'

export const CourseEditItem = ({ course, onChange, ...props }) => {
  const { deal } = useDeals()
  const [show, changeShow] = useState(false)
  const toggleShow = () => changeShow(!show)

  useEffect(() => {
    if (course && !course.name) {
      changeShow(true)
    }
  }, [course])

  const handleCancel = () => {
    if (course && !course.name) {
      props.onDelete(props.id)
    }
    toggleShow()
  }

  const handleChange = (id, item) => {
    changeShow(false)
    onChange(id, item)
  }

  return (
    <>
      {!show && (
        <LeadInfoBodyCourse>
          <LeadInfoBodyCourseName>
            {props.id + 1 + '.- ' + course.name}
          </LeadInfoBodyCourseName>
          <LeadInfoBodyCoursePrice>
            Precio: {deal && deal.money && deal.money.symbol} {course.price} {deal && deal.money && deal.money.code}
          </LeadInfoBodyCoursePrice>
          <LeadInfoBodyCourseCertificate>
            Certificado:{' '}
            {course.agreement
              ? course.agreement.institution
              : 'No está asocioado'}
          </LeadInfoBodyCourseCertificate>
          <LeadInfoBodyCourseCertificate>
            Modalidad Certificado:{' '}
            {course.modality
              ? course.modality
              : 'Físico'}
          </LeadInfoBodyCourseCertificate>
          <LeadInfoBodyCourseEdit onClick={toggleShow}>
            Editar
          </LeadInfoBodyCourseEdit>
        </LeadInfoBodyCourse>
      )}
      {show && (
        <LeadCourseForm
          course={course}
          {...props}
          onChange={handleChange}
          onCancel={handleCancel}
          isCourseStudent
        />
      )}
    </>
  )
}
