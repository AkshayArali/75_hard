import { useRef, useState } from 'react'

const MAX_WIDTH = 800
const QUALITY = 0.75

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      const canvas = document.createElement('canvas')
      let { width, height } = img
      if (width > MAX_WIDTH) {
        height = (height * MAX_WIDTH) / width
        width = MAX_WIDTH
      }
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('No canvas context'))
        return
      }
      ctx.drawImage(img, 0, 0, width, height)
      resolve(canvas.toDataURL('image/jpeg', QUALITY))
    }
    img.onerror = () => reject(new Error('Image load failed'))
    img.src = url
  })
}

interface ProgressPhotoProps {
  value: string | undefined
  onChange: (dataUrl: string) => void
  onRemove: () => void
  dateLabel: string
}

export default function ProgressPhoto({ value, onChange, onRemove, dateLabel }: ProgressPhotoProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fullscreen, setFullscreen] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file?.type.startsWith('image/')) return
    try {
      const dataUrl = await compressImage(file)
      onChange(dataUrl)
    } catch (err) {
      console.error(err)
    }
    e.target.value = ''
  }

  return (
    <>
      <div className="p-3 rounded-xl bg-white/80 border border-maroon-200/60 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-maroon-800 font-medium">Progress photo</span>
          {value ? (
            <button
              type="button"
              onClick={onRemove}
              className="text-sm text-maroon-600 hover:text-maroon-800 underline"
            >
              Remove
            </button>
          ) : null}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFile}
          className="hidden"
        />
        {value ? (
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="block w-full rounded-lg overflow-hidden border border-maroon-200/60"
          >
            <img src={value} alt={`Progress ${dateLabel}`} className="w-full h-32 object-cover object-top" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full py-6 rounded-lg border-2 border-dashed border-maroon-300 text-maroon-600 hover:bg-sage-50 transition-colors"
          >
            Tap to add photo (camera or gallery)
          </button>
        )}
      </div>

      {fullscreen && value && (
        <button
          type="button"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setFullscreen(false)}
          aria-label="Close"
        >
          <img src={value} alt={`Progress ${dateLabel} full size`} className="max-w-full max-h-full object-contain" />
        </button>
      )}
    </>
  )
}
