import { useEffect, useState } from 'react'
function ImagePreview({ image }) {
  const [dimension, setDimension] = useState(null)
  const [imageurl, setimageurl] = useState(null)
  useEffect(() => {
    if (!image) {
      setDimension(null)
      setimageurl(null)
      return
    }
    const url = URL.createObjectURL(image)
    setimageurl(url)
    const img = new Image()
    img.onload = () => {
      setDimension({
        width: img.width,
        height: img.height
      })
    }
    img.src = url
    return () => URL.revokeObjectURL(url)
  }, [image])
  if (!image) return null

  const fileSize = (image.size / (1024 * 1024)).toFixed(2)

  return (
    <section className="image-section">
      <h2>Image Preview</h2>

      <div className="placeholder">
        <img src={imageurl} alt="Upload" className='preview-image' />
        <div className="image-details">
          <p>filesize : {fileSize} MB </p>
          {dimension && (
            <p>dimensions : {dimension.width} * {dimension.height}</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default ImagePreview