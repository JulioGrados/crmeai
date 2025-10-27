import { CourseEditItem } from './item'
import { LeadInfoBody, LeadInfoBodyCoursePlus } from '../leadEdit/styles'
import {
  StudentInfoTitle,
  StudentInfoBtns,
  StudentInfoBtnCancel,
  StudentInfoBtnSave,
  StudentInfoBtnSaveText
} from '../students/styles'
import { IconLayer } from '../icons'

export const LeadEditCoursesList = ({
  courses = [],
  onChange,
  onCancel,
  onSubmit,
  isCourseStudent = false
}) => {
  const dealCourses = JSON.parse(JSON.stringify(courses))
  // console.log('courses inicial', courses)
  // console.log('dealcourses inicial', dealCourses)
  const handleAdd = () => {
    dealCourses.push({})
    onChange(dealCourses.slice(), 'courses')
  }

  const handleChange = (id, course) => {
    dealCourses[id] = course
    onChange(dealCourses.slice(), 'courses')
  }

  const handleDelete = id => {
    dealCourses.splice(id, 1)
    onChange(dealCourses.slice(), 'courses')
  }

  return (
    <LeadInfoBody background>
      {isCourseStudent && (
        <StudentInfoTitle>Editar cursos del estudiante</StudentInfoTitle>
      )}
      {dealCourses.map((course, idx) => (
        <CourseEditItem
          id={idx}
          key={idx}
          course={course}
          onChange={handleChange}
          onDelete={handleDelete}
        />
      ))}

      <LeadInfoBodyCoursePlus onClick={handleAdd}>
        {dealCourses.length ? '+ agregar un curso más' : '+ agregar un curso'}
      </LeadInfoBodyCoursePlus>
      <StudentInfoBtns>
        <StudentInfoBtnCancel type='button' onClick={onCancel}>
          Cancelar
        </StudentInfoBtnCancel>
        <StudentInfoBtnSave type='button' onClick={onSubmit}>
          <IconLayer color='#fff' />
          <StudentInfoBtnSaveText>Editar</StudentInfoBtnSaveText>
        </StudentInfoBtnSave>
      </StudentInfoBtns>
    </LeadInfoBody>
  )
}
