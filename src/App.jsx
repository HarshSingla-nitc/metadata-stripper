import './App.css'
import UploadArea from './components/UploadArea'
import ImagePreview from './components/ImagePreview'
import MetadataPanel from './components/MetadataPanel'
import ProcessedImage from './components/ProcessedImage'
import { useState } from 'react'

function App() {
  const [image, setImage] = useState(null)
  const [cleanimage, setCleanimg] = useState(null)

  function removeMetadata() {
    if (!image) return

    const img = new Image()
    const imgurl = URL.createObjectURL(image)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')

      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      canvas.toBlob((blob) => {
        if (blob) {
          setCleanimg(blob)
        }
        URL.revokeObjectURL(imgurl)
      }, 'image/jpeg', 0.9)
    }
    img.src = imgurl
  }

  return (
    <div className="app">
      <header className="header">
        <h1>MetaClean</h1>
        <p>Remove hidden metadata from your images.</p>
      </header>

      <main className="main">
        <UploadArea setImage={setImage} />

        <ImagePreview image={image} />

        <MetadataPanel image={image} />

        <button className="remove-button"
          onClick={removeMetadata}
          disabled={!image}>
          Remove Metadata
        </button>

        <ProcessedImage
          image={cleanimage}
          originalImage={image}
        />
      </main>
    </div>
  )
}

export default App