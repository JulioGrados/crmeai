import {
  StudentInfoBody,
  StudentInfoBodyUsers,
  StudentHeader,
  StudentHeaderTitle,
  StudentHeaderMount
} from './styles'

import { StudentItem } from './item'
import { useDeals } from '../../hooks'

export const StudentsList = ({ students, onDelete }) => {
  let value = 0
  const { deal } = useDeals()
  students.forEach(student =>
    student.courses.forEach(course => (value += course.price))
  )

  return (
    <StudentInfoBody>
      <StudentInfoBodyUsers>
        {students.map((item, idx) => (
          <StudentItem
            {...item}
            onDelete={onDelete}
            id={idx}
            isSide
            key={idx}
          />
        ))}
      </StudentInfoBodyUsers>
      <StudentHeader footer>
        <StudentHeaderTitle>Valor del trato</StudentHeaderTitle>
        <StudentHeaderMount>{deal && deal.money && deal.money.symbol} {value}.00 {deal && deal.money && deal.money.code}</StudentHeaderMount>
      </StudentHeader>
    </StudentInfoBody>
  )
}
