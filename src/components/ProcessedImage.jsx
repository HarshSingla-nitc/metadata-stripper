import { useEffect, useState } from "react"

function ProcessedImage({ image, originalImage }) {
  const [imageurl, setimageurl] = useState(null)

  useEffect(() => {
    if (!image) {
      setimageurl(null)
      return
    }

    const url = URL.createObjectURL(image)
    setimageurl(url)

    return () => URL.revokeObjectURL(url)
  }, [image])

  if (!image || !originalImage) return null

  const orgsize = originalImage.size
  const cleansize = image.size

  const orgsizeMB = (orgsize / (1024 * 1024)).toFixed(2)
  const cleansizeMB = (cleansize / (1024 * 1024)).toFixed(2)

  const diff = orgsize - cleansize

  const percentage = orgsize > 0
    ? ((diff / orgsize) * 100).toFixed(1)
    : 0

  function downloadImage() {
    const link = document.createElement('a')
    link.href = imageurl
    link.download = 'clean-image.jpg'
    link.click()
  }

  return (
    <section className="result-section">
      <h2>Clean Image</h2>

      <img src={imageurl} alt="clean img" className="preview-image" />

      <div className="image-details">
        <p>Original size: {orgsizeMB} MB</p>
        <p>Clean size: {cleansizeMB} MB</p>

        <p>
          Size difference: {Math.abs(diff / (1024 * 1024)).toFixed(2)} MB
        </p>

        {diff > 0 ? (
          <p>Size reduced: {percentage}%</p>
        ) : diff < 0 ? (
          <p>Size increase: {Math.abs(percentage)}%</p>
        ) : (
          <p>Files are of same size</p>
        )}
      </div>

      <button className="download-button" onClick={downloadImage}>
        Download file
      </button>
    </section>
  )
}

export default ProcessedImage