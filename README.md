# MetaClean (Metadata Stripper)

Privacy-focused, client-side image metadata inspector and stripper built with React, Vite, and `exifr`. MetaClean inspects embedded EXIF/image metadata in the browser and strips it completely before download without uploading your images to any server.

## Features

- **100% Client-Side Processing**: Images stay on your device; metadata inspection and removal run entirely in the browser.
- **Hidden Metadata Inspection**: Parses and displays embedded EXIF and image metadata tags using `exifr`.
- **Metadata Removal**: Re-renders the uploaded image onto an HTML5 `<canvas>` and exports a clean JPEG (`image/jpeg`, quality `0.9`) free of EXIF/GPS/camera metadata.
- **File Size Comparison & Download**: Shows original size, cleaned size, and percentage size difference, with one-click download (`clean-image.jpg`).

## Tech Stack

- **Frontend**: React 19, Vite 8
- **Metadata Parsing**: `exifr`
- **Linting**: Oxlint

## Project Structure

```text
metadata-stripper/
├── public/
├── src/
│   ├── components/
│   │   ├── ImagePreview.jsx
│   │   ├── MetadataPanel.jsx
│   │   ├── ProcessedImage.jsx
│   │   └── UploadArea.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation & Running Locally

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (typically `http://localhost:5173`).

### Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run lint` — Run Oxlint checks
- `npm run preview` — Preview the production build locally
