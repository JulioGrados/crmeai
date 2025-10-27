import { sumPriceCourses } from 'utils/functions/sale'
import { useDeals } from '../../hooks'

import {
  LeadInfoBody,
  LeadInfoBodyItem,
  LeadInfoBodyItemName,
  LeadInfoBodyItemText
} from '../leadEdit/styles'

export const LeadEditCoursesInfo = ({ courses = [], background = false }) => {
  const { deal } = useDeals()
  // console.log('deal', deal)
  return (
    <>
      {courses.map((course, idx) => (
        <LeadInfoBody background={background} key={idx}>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemName isComplete>
              {idx + 1 + '.- ' + course.name}
            </LeadInfoBodyItemName>
            {/* <LeadInfoBodyItemText>{course.name}</LeadInfoBodyItemText> */}
          </LeadInfoBodyItem>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemText isComplete>
              Certificado:{' '}
              {course.agreement
                ? course.agreement.institution
                : 'No está asocioado'}
            </LeadInfoBodyItemText>
          </LeadInfoBodyItem>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemText isComplete>
              Modalidad del certificado:{' '}
              {course.modality
                ? course.modality
                : 'Físico'}
            </LeadInfoBodyItemText>
          </LeadInfoBodyItem>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemText isComplete>
              Precio: {deal && deal.money && deal.money.symbol} {course.price}.00 {deal && deal.money && deal.money.code}
            </LeadInfoBodyItemText>
          </LeadInfoBodyItem>
        </LeadInfoBody>
      ))}
    </>
  )
}
