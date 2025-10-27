import {
  StudentInfoBodyUserData,
  StudentInfoBodyUserIcon,
  StudentInfoBodyUserText,
  StudentInfoBodyUserTextSmall,
  StudentInfoBodyCourseText
} from './styles'

import { IconUserLine, IconLayer, IconCart } from '../icons'
import { getFullName } from 'utils/functions/user'
import { useDeals } from '../../hooks'
import { CourseModal } from './modal'

export const StudentItemInfo = ({ student, courses }) => {
  const { deal } = useDeals()
  const studentRef = student && student.ref ? student.ref : student

  let value = 0
  courses.forEach(course => (value += course.price))

  return (
    <>
      <StudentInfoBodyUserData>
        <StudentInfoBodyUserIcon>
          <IconUserLine size='12px' color='#010101' />
        </StudentInfoBodyUserIcon>
        <StudentInfoBodyUserText>
          {getFullName(studentRef)}
        </StudentInfoBodyUserText>
      </StudentInfoBodyUserData>
      <StudentInfoBodyUserData>
        <StudentInfoBodyUserIcon>
          <IconLayer size='13px' color='#000' />
        </StudentInfoBodyUserIcon>
        <StudentInfoBodyUserText>
          {courses.map((course, idx) => {
            const ref = course.ref
            return (
              <span key={idx}>
                <CourseModal key={idx} event={ref} disabled={false}>
                  <StudentInfoBodyCourseText >{ref.name}</StudentInfoBodyCourseText>
                </CourseModal>
                {course.agreement && course.agreement.institution && <StudentInfoBodyUserTextSmall>{'(' + (course.modality ? course.modality : 'Físico') + ' - ' + course.agreement.institution + ')'}</StudentInfoBodyUserTextSmall>}
              </span>
            )
          })}
        </StudentInfoBodyUserText>
      </StudentInfoBodyUserData>
      <StudentInfoBodyUserData>
        <StudentInfoBodyUserIcon>
          <IconCart size='13px' color='#000' />
        </StudentInfoBodyUserIcon>
        <StudentInfoBodyUserText>Valor: {deal && deal.money && deal.money.symbol} {value} {deal && deal.money && deal.money.code}</StudentInfoBodyUserText>
      </StudentInfoBodyUserData>
    </>
  )
}
