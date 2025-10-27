import { PreviewMin, UploadButton, PrevienMultiple } from '../upload/styles'
import { useState } from 'react'

import Link from 'next/link'
import { MEDIA_PATH } from 'utils/files/path'

export const Multiple = ({ image, name, onChange, required, preview = false }) => {
  const [urlImage, setUrl] = useState([])
  const urls = []

  const handleChange = (file, name) => {
    var reader = new window.FileReader()
    reader.onload = function (e) {
      setUrl([...urlImage, e.target.result])
    }
    reader.readAsDataURL(file)
    onChange && onChange(file, name)
  }
  // console.log('urlImage', urlImage)
  return (
    <>
      {
        <PrevienMultiple>
          {
            urlImage.map((url, index) => (
              <PreviewMin key={index} src={url} />
            ))
          }
        </PrevienMultiple>
      }
      <UploadButton
        name={name}
        type="file"
        onChange={handleChange}
        multiple
      />
    </>
  )
}
