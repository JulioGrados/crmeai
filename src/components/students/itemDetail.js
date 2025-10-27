import {
  StudentInfoHeader,
  StudentInfoHeaderName,
  StudentInfoHeaderNameText,
  StudentInfoHeaderMount,
  StudentInfoBtns,
  StudentInfoBtnClose,
  StudentInfoBtnsDelete
} from './styles'

import { IconCart } from '../icons'
import { StudentInfo } from './studentInfo'
import { LeadEditCourses } from '../coursesEdit'
import { useDeals } from '../../hooks'

export const StudentItemDetail = ({ student, courses, onCancel, onDelete }) => {
  const { deal } = useDeals()
  const studentRef = student && student.ref ? student.ref : student
  let value = 0
  courses.forEach(course => (value += course.price))

  return (
    <>
      <StudentInfo student={studentRef} />
      <LeadEditCourses student={studentRef} courses={courses} />
      <StudentInfoHeader>
        <StudentInfoHeaderName>
          <IconCart size='13px' color='#010101' />
          <StudentInfoHeaderNameText>
            Valor del estudiante
          </StudentInfoHeaderNameText>
        </StudentInfoHeaderName>
        <StudentInfoHeaderMount>{deal && deal.money && deal.money.symbol} {value}.00 {deal && deal.money && deal.money.code}</StudentInfoHeaderMount>
      </StudentInfoHeader>
      <StudentInfoBtns>
        <StudentInfoBtnsDelete onClick={onDelete}>
          Eliminar
        </StudentInfoBtnsDelete>
        <StudentInfoBtnClose onClick={onCancel}>Cerrar</StudentInfoBtnClose>
      </StudentInfoBtns>
    </>
  )
}
