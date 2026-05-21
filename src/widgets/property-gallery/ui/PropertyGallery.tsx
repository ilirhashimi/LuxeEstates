import PlayCircleOutlineRoundedIcon from '@mui/icons-material/PlayCircleOutlineRounded'
import { useState } from 'react'

type PropertyGalleryProps = {
  title: string
  images: string[]
  videoUrl?: string
}

export function PropertyGallery({ title, images, videoUrl }: PropertyGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0])

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[32px]">
        <img alt={title} className="h-[20rem] w-full object-cover md:h-[24rem]" src={activeImage} />
        {videoUrl ? (
          <a
            className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-black/45 px-5 py-3 text-sm font-medium text-white backdrop-blur"
            href={videoUrl}
            rel="noreferrer"
            target="_blank"
          >
            <PlayCircleOutlineRoundedIcon fontSize="small" />
            Watch property video
          </a>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {images.map((image) => (
          <button
            key={image}
            className={`overflow-hidden rounded-[24px] border ${
              activeImage === image ? 'border-[var(--color-primary)]' : 'border-transparent'
            }`}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <img alt={`${title} gallery`} className="h-28 w-full object-cover" loading="lazy" src={image} />
          </button>
        ))}
      </div>
    </div>
  )
}
