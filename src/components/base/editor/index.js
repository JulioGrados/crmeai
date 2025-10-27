import CKEditor from 'ckeditor4-react'

export const EditorCK = ({ name, value = '', onChange }) => {
  return (
    <CKEditor
      id={name}
      editorName={name}
      data={value}
      onChange={content => onChange(content.editor.getData(), name)}
      config={{ extraPlugins: 'emoji' }}
    />
  )
}
