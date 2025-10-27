import {
  CourseContent,
  CourseSection,
  CourseSectionTitle,
  CourseSectionItem,
  CourseSectionItemName,
  CourseSectionItemContent
} from './styles'

export const CourseInfo = ({ onSuccess, course }) => {
  return (
    <CourseContent>
      <CourseSection>
        <CourseSectionTitle>1.- Datos iniciales</CourseSectionTitle>
        <CourseSectionItem>
          <CourseSectionItemName>Nombre:</CourseSectionItemName>
          <CourseSectionItemContent>{course.name}</CourseSectionItemContent>
        </CourseSectionItem>
        <CourseSectionItem>
          <CourseSectionItemName>Descripción:</CourseSectionItemName>
          <CourseSectionItemContent>
            {course.description}
          </CourseSectionItemContent>
        </CourseSectionItem>
      </CourseSection>
      <CourseSection>
        <CourseSectionTitle>2.- Datos del curso</CourseSectionTitle>
        <CourseSectionItem>
          <CourseSectionItemName>Precio:</CourseSectionItemName>
          <CourseSectionItemContent>{course.price}</CourseSectionItemContent>
        </CourseSectionItem>
        <CourseSectionItem>
          <CourseSectionItemName>Horas academicas:</CourseSectionItemName>
          <CourseSectionItemContent>
            {course.academicHours}
          </CourseSectionItemContent>
        </CourseSectionItem>
        <CourseSectionItem>
          <CourseSectionItemName>Número de evaluaciones:</CourseSectionItemName>
          <CourseSectionItemContent>
            {course.numberEvaluation}
          </CourseSectionItemContent>
        </CourseSectionItem>
        {course.agreement && (
          <CourseSectionItem>
            <CourseSectionItemName>Convenio:</CourseSectionItemName>
            <CourseSectionItemContent>
              {course.agreement.institution}
            </CourseSectionItemContent>
          </CourseSectionItem>
        )}
      </CourseSection>
      <CourseSection>
        <CourseSectionTitle>3.- Datos profesor(es)</CourseSectionTitle>
        {course.teachers.map((item, idx) => (
          <div key={idx}>
            <CourseSectionItem>
              <CourseSectionItemName>Nombre:</CourseSectionItemName>
              <CourseSectionItemContent>{item.names}</CourseSectionItemContent>
            </CourseSectionItem>
            <CourseSectionItem>
              <CourseSectionItemName>Descripción:</CourseSectionItemName>
              <CourseSectionItemContent>
                {item.description}
              </CourseSectionItemContent>
            </CourseSectionItem>
          </div>
        ))}
      </CourseSection>
    </CourseContent>
  )
}
