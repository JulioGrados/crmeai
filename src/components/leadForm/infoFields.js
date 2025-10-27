import { LeadEdit } from '../leadEdit'
import { LeadEditCourses } from '../coursesEdit'

export const InfoLeadFields = () => {
  return (
    <>
      <LeadEdit isSide />
      <br />
      <LeadEditCourses isSide />
    </>
  )
}
