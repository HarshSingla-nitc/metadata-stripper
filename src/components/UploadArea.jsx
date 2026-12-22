function UploadArea({ setImage }) {
    function handleFile(file) {
        if (!file) return
        if (file.type !== "image/jpeg" && file.type !== "image/png") {
            alert("Only JPEG and PNG files to be uploaded")
            return
        }
        setImage(file)
    }
    function handleDrop(e) {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        handleFile(file)
    }
    function handleDragOver(e) {
        e.preventDefault()
    }
    function handleChange(e) {
        const file = e.target.files[0]
        handleFile(file)
    }
    return (
        <section className="upload-section">
            <h2>Clean your image privately</h2>
            <p>Your images never leave your device.</p>

            <div className="upload-box"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <h3>Drop your image here</h3>
                <p>or</p>
                <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleChange}
                />
                <p className="file-info">Supports JPEG and PNG</p>
            </div>
        </section>
    )
}

export default UploadArea