import { useState, useEffect } from 'react'
import { IconPencil, IconLayer } from '../icons'
import { LeadEditCoursesInfo } from './info'
import { LeadEditCoursesList } from './list'

import { useDeals } from '../../hooks'

import {
  StudentInfoHeader,
  StudentInfoHeaderName,
  StudentInfoHeaderNameText,
  StudentInfoHeaderEdit
} from '../students/styles'

export const LeadEditCourses = ({
  courses = [],
  isSide = false,
  student,
  onSuccess
}) => {
  const [showEdit, changeShowEdit] = useState(false)
  const [coursesEdit, changeCoursesEdit] = useState(courses)
  const handleChangeShow = () => changeShowEdit(!showEdit)

  const { deal, ...dealFunc } = useDeals()

  const handleSubmit = async () => {
    const index = deal.students.findIndex(
      item => item.student.ref && item.student.ref._id.toString() === student._id.toString()
    )

    if (index !== -1) {
      deal.students[index].courses = coursesEdit
    }

    const respUpdate = await dealFunc.course(deal._id, {
      students: deal.students
    })

    if (respUpdate.success) {
      onSuccess && onSuccess()
      changeShowEdit(false)
    }
  }

  const handleCancel = () => {
    changeCoursesEdit(courses)
    changeShowEdit(false)
  }

  useEffect(() => {
    if (courses.length === 0) {
      changeShowEdit(true)
    }
    changeCoursesEdit(courses)
  }, [courses])

  return (
    <>
      <StudentInfoHeader>
        <StudentInfoHeaderName>
          <IconLayer color='#101010' size='12px' />
          <StudentInfoHeaderNameText isSide={isSide}>
            Cursos
          </StudentInfoHeaderNameText>
        </StudentInfoHeaderName>
        {!showEdit && (
          <StudentInfoHeaderEdit onClick={handleChangeShow}>
            <IconPencil color='#101010' size='14px' />
          </StudentInfoHeaderEdit>
        )}
      </StudentInfoHeader>

      {!showEdit && <LeadEditCoursesInfo courses={courses} background />}

      {showEdit && (
        <LeadEditCoursesList
          courses={coursesEdit}
          onSuccess={handleChangeShow}
          onChange={changeCoursesEdit}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isCourseStudent
        />
      )}
    </>
  )
}
