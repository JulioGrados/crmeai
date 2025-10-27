import { UploadPreview, UploadButton } from './styles'
import { useState } from 'react'

import Link from 'next/link'
import { MEDIA_PATH } from 'utils/files/path'

export const Upload = ({ image, name, onChange, required, preview = false }) => {
  const [urlImage, setUrl] = useState('')

  const handleChange = (file, name) => {
    var reader = new window.FileReader()
    reader.onload = function (e) {
      setUrl(e.target.result)
    }
    reader.readAsDataURL(file)
    onChange && onChange(file, name)
  }

  return (
    <>
      <UploadPreview preview={preview}>
        {
          urlImage
            ? <img src={urlImage} />
            : image && <Link href={MEDIA_PATH + image}>
              <a target="_blank">
                <img src={MEDIA_PATH + image} />
              </a>
            </Link>
        }
      </UploadPreview>
      {
        !preview &&
          <UploadButton
            required={required}
            name={name}
            type="file"
            onChange={handleChange}
          />
      }
    </>
  )
}
