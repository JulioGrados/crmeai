import { SelectDouble } from '../base/select/selectDouble'
import professionsData from 'utils/functions/profession'
import degreesData from 'utils/functions/degrees'

export const Item = ({ id, profession, degree, onChange }) => {
  const handleChange = ({ value1, value2 }) => {
    onChange({
      id,
      degree: value1,
      profession: value2
    })
  }
  if (degree) {
    console.log(degreesData.find(item => item.label === degree))
  }

  return (
    <>
      <SelectDouble
        selectOne={{
          options: professionsData,
          isSearchable: true
        }}
        selectTwo={{
          options: degreesData,
          isSearchable: true
        }}
        degree={degree && degreesData.find(item => item.label === degree)}
        profession={profession && professionsData.find(item => item.label === profession)}
        onChange={handleChange}
      />
    </>
  )
}
