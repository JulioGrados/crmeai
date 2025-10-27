import { useState, useEffect } from 'react'

import { SelectCourse } from './selectCourse'
import { IconTrash } from '../icons'
import { Confirm } from '../base'
import { SelectCourseItem, SelectContainer, SelectPlussItem } from './styles'

import { useCourses, useDeals } from '../../hooks'

export const SelectCoursesGeneral = ({ courses = [], onChange }) => {
  const { list } = useCourses()
  // const { courseAsessor } = useCourses({ asessor: true })
  const [length, setLength] = useState(courses.length)

  const { deal } = useDeals()
  const disabled = deal && deal.status !== 'Abierto'

  useEffect(() => {
    setLength(courses.length)
  }, [courses.length])

  const handleChange = (id, course) => {
    if (id > courses.length) {
      courses.push(course)
    } else {
      courses[id] = course
    }
    setLength(courses.length)
    onChange(courses, 'courses')
  }

  const handleDelete = id => {
    courses.splice(id, 1)
    setLength(courses.length)
    onChange(courses, 'courses')
  }

  return (
    <div>
      {courses.length > 0 &&
        courses.map((course, idx) => (
          <SelectCourseItem total={courses.length} key={idx}>
            <SelectContainer total={courses.length}>
              <SelectCourse
                courses={list}
                course={course}
                onChange={course => handleChange(idx, course)}
              />
            </SelectContainer>
            {courses.length > 1 && !disabled && (
              <Confirm
                onOk={() => handleDelete(idx)}
                message='¿Esta seguro de eliminar este curso?'
              >
                <IconTrash size='12px' />
              </Confirm>
            )}
          </SelectCourseItem>
        ))}
      {(length > courses.length || length === 0) && (
        <SelectCourse
          courses={list}
          onChange={course => handleChange(length, course)}
        />
      )}
      {length > 0 && (
        <SelectPlussItem onClick={() => setLength(courses.length + 1)}>
          Agregar uno más
        </SelectPlussItem>
      )}
    </div>
  )
}
