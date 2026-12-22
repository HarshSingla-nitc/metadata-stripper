import { useEffect, useState } from 'react'
import * as exifr from 'exifr'

function MetadataPanel({ image }) {
  const [metadata, setMetadata] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function exractmetadata() {
      if (!image) {
        setMetadata(null)
        return
      }
      setLoading(true)
      try {
        const data = await exifr.parse(image)
        setMetadata(data || {})
      }
      catch (error) {
        console.error(error)
        setMetadata({})
      }
      finally {
        setLoading(false)
      }
    }
    exractmetadata()
  }, [image])

  if (!image) return null

  return (
    <section className="metadata-section">
      <h2>Hidden Metadata</h2>
      {loading && <p>Extracting metadata... </p>}
      {!loading && metadata && Object.keys(metadata).length === 0 && (
        <p>no Metadata found in this image</p>
      )}
      {!loading && metadata && Object.keys(metadata).length > 0 && (
        <div className="metadata-list">
          {
            Object.entries(metadata).map(([key, value]) => (
              <div className="metadata-item" key={key}>
                {key}:
                <span>
                  {typeof value === 'object' ?
                    JSON.stringify(value) : String(value)}
                </span>
              </div>
            ))
          }
        </div>
      )}
    </section>
  )
}
export default MetadataPanel