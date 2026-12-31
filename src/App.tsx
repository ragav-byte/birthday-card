import { useEffect, useRef, useState, type CSSProperties } from 'react'

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`
const coverWidth = 402
const coverHeight = 874

// The original Figma layer order and positions, in cover-frame coordinates.
const backgroundLayers = [
  ['5:3073', '674e9548a42f008d.png', 255, -17, 159, 159],
  ['5:3041', '136ec33c4c8410ff.png', 29, 142, 343, 182],
] as const

const nameLayers = [
  ['5:3059', '26748f6c08430b3b.png', 88, 389, 48, 41],
  ['5:3061', '435a1167d0658e5a.png', 171, 392, 33, 39],
  ['5:3049', '5555a2edbe4f3db4.png', 205, 385, 36, 44],
  ['5:3051', 'd8d809c40e519a9c.png', 245, 389, 41, 41],
  ['5:3053', '7279c6a2ab05df7b.png', 289, 395, 18, 35],
  ['5:3063', '9502525dded4174f.png', 139, 404, 31, 26],
] as const

const ageLayers = [
  ['6:3153', '6b587d96b360c7f4.png', 163, 326, 35, 48],
  ['6:3155', '0bccba1e5c52ae09.png', 198, 324, 41, 53],
  ['6:3158', '884132c830cf2d18.png', 236, 298, 30, 42],
  ['6:3167', '1d22ead36a51fe3d.png', 268, 307, 27, 33],
] as const

const foregroundLayers = [
  ['6:3169', '5730753c2b131155.png', 47, 488, 313, 307],
  ['5:3067', '4052c698b87f0053.png', -27, -17, 192, 192],
  ['5:3070', '11c52446aef64a28.png', 23, 464, 92, 90],
  ['5:3100', '57926cfda7506160.png', 174, 62, 77, 84],
  ['5:3109', '17f8611259b8ebe8.png', -3, 716, 174, 158],
  ['5:3115', '79237a474199a5f0.png', 6.234, 621.193, 62, 112, -6.6],
  ['5:3088', 'da2827e6c523b791.png', 289, 742, 134, 132],
  ['5:3085', '4ba2eb0f2f14a052.png', 307, 488, 129, 111],
  ['6:3142', 'f7157a8dc7933aa9.png', 23, 311, 54, 58],
  ['5:3121', '25d860f1a80dbc4c.png', 334, 356, 71, 96],
] as const

type Layer = (typeof backgroundLayers | typeof nameLayers | typeof ageLayers | typeof foregroundLayers)[number]

const wobbleDelays: Partial<Record<Layer[0], string>> = {
  '5:3067': '120ms', // Disco ball
  '5:3100': '300ms', // Clover
  '6:3142': '480ms', // Party cat
  '5:3070': '660ms', // Blue eye
  '5:3085': '840ms', // Purple star
}

function CoverLayer({ layer, onError }: { layer: Layer; onError: () => void }) {
  const [id, filename, left, top, width, height, rotation] = layer
  const isCake = id === '6:3169'
  const wobbleDelay = wobbleDelays[id]

  return (
    <div
      className={`absolute overflow-hidden${wobbleDelay ? ' motion-safe:animate-sticker-wobble' : ''}`}
      data-node-id={id}
      style={{
        left: `${(left / coverWidth) * 100}%`,
        top: `${(top / coverHeight) * 100}%`,
        width: `${(width / coverWidth) * 100}%`,
        height: `${(height / coverHeight) * 100}%`,
        rotate: rotation === undefined ? undefined : `${rotation}deg`,
        animationDelay: wobbleDelay,
      }}
    >
      <img
        className={
          isCake
            ? 'absolute -left-[0.04%] top-[7.33%] h-[92.51%] w-[100.08%] max-w-none'
            : 'absolute inset-0 size-full object-cover'
        }
        src={`${assetPathPrefix}/${filename}`}
        alt=""
        onError={onError}
      />
    </div>
  )
}

function Cover() {
  const [failed, setFailed] = useState(false)
  const renderLayer = (layer: Layer) => (
    <CoverLayer key={layer[0]} layer={layer} onError={() => setFailed(true)} />
  )

  return (
    <section aria-label="Card cover" className="grid min-h-dvh w-full grid-rows-[1fr_auto] place-items-center">
      {failed ? (
        <p className="px-6 text-center text-base text-black" role="status">
          Happy 25th birthday, Rashmi! The cover artwork couldn’t load.
        </p>
      ) : (
        <div
          className="relative aspect-[402/874] w-full max-w-[calc((100dvh-3rem)*402/874)] overflow-hidden"
          data-node-id="5:26"
          role="img"
          aria-label="Happy 25th birthday, Rashmi! A scrapbook collage with a disco ball, clover, starbursts, and birthday cake."
        >
          {backgroundLayers.map(renderLayer)}
          <div className="absolute inset-0 origin-[49.13%_46.68%] motion-safe:animate-sticker-pulse [animation-delay:450ms]">
            {nameLayers.map(renderLayer)}
          </div>
          <div className="absolute inset-0 origin-[56.97%_38.62%] motion-safe:animate-sticker-pulse">
            {ageLayers.map(renderLayer)}
          </div>
          {foregroundLayers.map(renderLayer)}
        </div>
      )}
      <a
        href="#birthday-note"
        className="flex h-12 items-center gap-2 px-4 text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
      >
        Scroll for your note <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

// The flower and the two cropped stars sit behind the note in the Figma frame.
const noteStickers = [
  { id: '7:3206', file: '7d811411c9f66710.png', x: 304, y: 319, w: 98, h: 85 },
  { id: '5:3079', file: '77cc17f7f222db8f.png', x: 201, y: 58, w: 75, h: 73, crop: 'left-[-0.16%] top-[-105.88%] h-[205.88%] w-[157.79%]', motion: 'motion-safe:animate-star-twinkle' },
  { id: '7:3204', file: '77cc17f7f222db8f.png', x: 324, y: 145, w: 59, h: 56, crop: 'left-[-42.85%] top-0 h-[192.31%] w-[142.99%]', motion: 'motion-safe:animate-star-dart' },
  { id: '5:3091', file: 'fea875489b78fa13.png', x: 334, y: 601, w: 48, h: 49 },
  { id: '5:3082', file: 'd7d28fc4134a103b.png', x: 308, y: 13, w: 74, h: 81, flip: true },
  { id: '6:3136', file: 'b31c4cbb6d1bda95.png', x: 270, y: 717, w: 128, h: 157 },
  { id: '6:3139', file: 'e339d63de313fba8.png', x: 30, y: 53, w: 105, h: 100, motion: 'motion-safe:animate-star-twinkle' },
  { id: '7:3209', file: '0b3ba6481eab8f3d.png', x: 0, y: 700, w: 150, h: 209 },
]

function BirthdayNote() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [stickerFailed, setStickerFailed] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const renderSticker = (sticker: (typeof noteStickers)[number], index: number) => (
    <div
      key={sticker.id}
      data-node-id={sticker.id}
      className={`pointer-events-none absolute overflow-hidden ${inView ? (sticker.motion ?? 'motion-safe:animate-note-sticker') : ''}`}
      style={{
        left: `${(sticker.x / coverWidth) * 100}%`,
        top: `${(sticker.y / coverHeight) * 100}%`,
        width: `${(sticker.w / coverWidth) * 100}%`,
        height: `${(sticker.h / coverHeight) * 100}%`,
        animationDelay: `${index * 110}ms`,
      }}
    >
      <img
        alt=""
        src={`${assetPathPrefix}/${sticker.file}`}
        className={`absolute max-w-none ${sticker.crop ?? 'inset-0 size-full object-cover'} ${sticker.flip ? '-scale-y-100' : ''}`}
        onError={() => setStickerFailed(true)}
      />
    </div>
  )

  return (
    <section
      id="birthday-note"
      ref={sectionRef}
      tabIndex={-1}
      aria-label="Birthday note for Rashmi"
      className="grid min-h-dvh w-full grid-rows-[1fr_auto] place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-700"
    >
      <div
        data-node-id="6:3174"
        className="relative aspect-[402/874] w-full max-w-[calc((100dvh-3rem)*402/874)] overflow-hidden [container-type:inline-size]"
      >
        {noteStickers.slice(0, 3).map(renderSticker)}
        <p
          data-node-id="6:3178"
          className={`absolute top-[19.7941%] left-[7.4627%] w-[84.0796%] font-note-serif text-[4.9751cqw] leading-[normal] font-normal break-words text-black ${inView ? 'motion-safe:animate-note-arrival' : ''}`}
        >
          <span className="font-note-hand">Happieee 25th birthdayy mam</span>
          <span className="font-note-sans">. </span>
          I was thinking actually overthinking i know less overthinking but its still 2026(31st dec when I made this website so justifies it I guess. Got about 20 tabs of various stuff on what to gift and then one thing i noticed was I never questioned or got to know what you liked except for matcha. So the gift. As they are gonna be a lot more I’m not worried about what to gift. Thanks for being a fun entertaning friend and for the laughs and ragging you did and to many more not the ragging i hope :)
          <br />
          <br />
          Once again Happy Birthday and have great day and year. Wishing you nothing but the best.{' '}
          <span className="relative inline-grid whitespace-nowrap">
            {/* Reserve room for all three faces so each swap leaves the line in place. */}
            <span aria-hidden="true" className="invisible col-start-1 row-start-1">Cheers!!!</span>
            <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-note-hand">Cheers!!!</span>
            <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-note-sans">Cheers!!!</span>
            <span className={`absolute top-0 left-0 origin-left ${inView ? 'motion-safe:animate-note-type' : ''}`}>
              Cheers!!!
            </span>
          </span>
          <br />
          Try to be funny more even though you’re getting OLD lmaoo!
        </p>
        {noteStickers.slice(3).map((sticker, index) => renderSticker(sticker, index + 3))}
      </div>
      <div className="grid justify-items-center">
        {stickerFailed && (
          <p role="status" className="px-4 py-2 text-center text-sm text-neutral-700">
            Some stickers couldn’t load, but the birthday note is still here.
          </p>
        )}
        <a
          href="#birthday-reels"
          aria-label="Scroll to posts and reels"
          className="grid size-12 place-items-center text-xl font-medium text-neutral-700 hover:text-black"
        >
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}

const reelsStickers = [
  { id: '6:3133', file: '86ce8cfb6a9bf02f.png', x: 0, y: 682, w: 164, h: 205, motion: 'motion-safe:animate-note-sticker' },
  { id: '5:3103', file: '69f8995dd3c42840.png', x: 0, y: 61, w: 402, h: 102 },
  { id: '5:3094', file: '280991b636522e53.png', x: 23, y: 145, w: 59, h: 58, motion: 'motion-safe:animate-star-twinkle' },
  { id: '5:3097', file: 'bf52097e04c01516.png', x: 235.473, y: 599.7865, w: 91.63, h: 148.186, rotate: 98.45, motion: 'motion-safe:animate-sticker-swim' },
  { id: '6:3171', file: 'af53e9f92eed9922.png', x: 326, y: 753, w: 70, h: 121, motion: 'motion-safe:animate-note-sticker' },
  { id: '6:3145', file: 'b10c3b6200eeffec.png', x: 467.6, y: 936.18, w: 120, h: 139, rotate: 180, flip: true },
]

const instagramItems = [
  ['p', 'DSgTcUPDRUq'],
  ['p', 'DFW1VmbsgXY'],
  ['p', 'Dg6CUQex9Vw'],
  ['p', 'CwSefq_ICYr'],
  ['reel', 'Dba5J8jTN4Z'],
  ['p', 'DHCLDsANsCA'],
  ['reel', 'Df0g00OtYcn'],
  ['reel', 'DhJAHMAJ_J3'],
].map(([type, id], index) => ({
  id,
  type: type === 'reel' ? 'Reel' : 'Post',
  number: index + 1,
  url: `https://www.instagram.com/${type}/${id}/`,
  embedUrl: `https://www.instagram.com/${type}/${id}/embed/`,
}))

function InstagramCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function readIndex(track: HTMLDivElement) {
    return Array.from(track.children).reduce((closest, card, index) => {
      const left = (card as HTMLElement).offsetLeft
      const current = (track.children[closest] as HTMLElement).offsetLeft
      return Math.abs(left - track.scrollLeft) < Math.abs(current - track.scrollLeft) ? index : closest
    }, 0)
  }

  function move(direction: number) {
    const track = trackRef.current
    if (!track) return
    const index = Math.max(0, Math.min(instagramItems.length - 1, readIndex(track) + direction))
    track.scrollTo({ left: (track.children[index] as HTMLElement).offsetLeft })
  }

  return (
    <div
      data-node-id="6:3186"
      role="region"
      aria-label="Instagram posts and reels carousel"
      className="mx-[3.2338%] grid min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)] gap-1"
    >
      <div className="flex min-h-11 items-center justify-center gap-1 px-2 text-sm text-neutral-800">
        <button type="button" aria-label="Previous Instagram item" disabled={active === 0} onClick={() => move(-1)} className="size-11 shrink-0 rounded-full border border-neutral-300 text-lg disabled:border-transparent disabled:text-neutral-600">←</button>
        <span role="status" aria-atomic="true" className="min-w-10 text-center tabular-nums">{active + 1} / {instagramItems.length}</span>
        <button type="button" aria-label="Next Instagram item" disabled={active === instagramItems.length - 1} onClick={() => move(1)} className="size-11 shrink-0 rounded-full border border-neutral-300 text-lg disabled:border-transparent disabled:text-neutral-600">→</button>
      </div>
      <div
        ref={trackRef}
        onScroll={(event) => setActive(readIndex(event.currentTarget))}
        className="relative flex snap-x snap-mandatory gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto"
      >
        {instagramItems.map((item, index) => (
          <article
            key={item.id}
            inert={index !== active}
            aria-label={`Instagram ${item.type.toLowerCase()} ${item.number} of ${instagramItems.length}`}
            className="grid h-full min-w-0 shrink-0 basis-full snap-start grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-lg border border-neutral-200 bg-white"
          >
            <div className="grid min-h-0 place-items-center overflow-hidden bg-neutral-100 [container-type:size]">
              {/* Fit each cropped embed inside the available space without shifting the card. */}
              <div className={`relative overflow-hidden bg-neutral-50 ${item.type === 'Reel' ? 'aspect-[9/16] w-[min(100cqw,56.25cqh)]' : 'aspect-square w-[min(100cqw,100cqh)]'}`}>
                <iframe
                  src={item.embedUrl}
                  title={`Embedded Instagram ${item.type.toLowerCase()} ${item.number}`}
                  loading="lazy"
                  tabIndex={-1}
                  className={`absolute left-0 border-0 ${
                    item.type === 'Reel'
                      ? '-top-10 h-[calc(142.2222%+10rem)] w-[142.2222%] origin-top-left scale-[0.703125]'
                      : '-top-14 h-[calc(100%+10rem)] w-full'
                  }`}
                  allow="fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Open Instagram ${item.type.toLowerCase()} ${item.number} in a new tab`} className="flex min-h-11 items-center justify-end border-t border-neutral-200 px-3 text-sm text-neutral-800 underline underline-offset-4 focus-visible:-outline-offset-2">Open on Instagram</a>
          </article>
        ))}
      </div>
    </div>
  )
}

function BirthdayReels() {
  const [stickerFailed, setStickerFailed] = useState(false)

  const renderSticker = (sticker: (typeof reelsStickers)[number], index: number, startY: number, frameHeight: number) => (
    <img
      key={sticker.id}
      data-node-id={sticker.id}
      src={`${assetPathPrefix}/${sticker.file}`}
      alt=""
      className={`pointer-events-none absolute object-cover ${sticker.flip ? '-scale-y-100' : ''} ${sticker.motion ?? ''}`}
      style={{
        left: `${(sticker.x / coverWidth) * 100}%`,
        top: `${((sticker.y - startY) / frameHeight) * 100}%`,
        width: `${(sticker.w / coverWidth) * 100}%`,
        height: `${(sticker.h / frameHeight) * 100}%`,
        rotate: sticker.rotate === undefined ? undefined : `${sticker.rotate}deg`,
        animationDelay: `${index * 340}ms`,
      }}
      onError={() => setStickerFailed(true)}
    />
  )

  return (
    <section
      id="birthday-reels"
      tabIndex={-1}
      aria-labelledby="birthday-reels-heading"
      className="relative grid h-dvh w-full justify-items-center overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-700"
    >
      <div
        data-node-id="6:3179"
        className="grid h-full min-h-0 w-full max-w-[402px] grid-rows-[auto_minmax(0,1fr)_auto]"
      >
        <div className="relative aspect-[402/210] w-full max-w-[calc(23dvh*402/210)] justify-self-center [container-type:inline-size]">
          {[reelsStickers[1], reelsStickers[2]].map((sticker, index) => renderSticker(sticker, index, 50, 210))}
          <h2
            id="birthday-reels-heading"
            data-node-id="6:3182"
            className="absolute top-[72.8571%] left-[3.2338%] font-card-caveat text-[7.9602cqw] leading-[normal] font-normal whitespace-nowrap text-black"
          >
            Posts and Reels you can relate to
          </h2>
        </div>
        <InstagramCarousel />
        <div className="relative aspect-[402/264] w-full max-w-[calc(20dvh*402/264)] justify-self-center overflow-hidden">
          {[reelsStickers[0], ...reelsStickers.slice(3)].map((sticker, index) => renderSticker(sticker, index, 610, 264))}
        </div>
      </div>
      {stickerFailed && (
        <p role="status" className="absolute bottom-12 bg-white px-4 py-2 text-center text-sm text-neutral-700">
          Some collage artwork couldn’t load.
        </p>
      )}
      <a
        href="#birthday-finale"
        aria-label="Scroll to the fourth birthday card page"
        className="absolute bottom-0 z-10 grid size-12 place-items-center text-xl font-medium text-neutral-700 hover:text-black"
      >
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

function BirthdayFinale() {
  const [reactionFailed, setReactionFailed] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const [stickerFailed, setStickerFailed] = useState(false)

  return (
    <section
      id="birthday-finale"
      tabIndex={-1}
      aria-labelledby="birthday-finale-heading"
      className="relative grid min-h-dvh w-full place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-700"
    >
      <div
        data-node-id="6:3187"
        className="relative aspect-[402/874] w-full max-w-[calc(100dvh*402/874)] overflow-hidden [container-type:inline-size]"
      >
        <div
          data-node-id="7:3406"
          className="absolute top-[18.0778%] left-[55.2239%] grid aspect-square w-[39.801%] place-items-center"
        >
          {reactionFailed ? (
            <p role="status" className="px-2 text-center text-sm text-neutral-700">The reaction image couldn’t load.</p>
          ) : (
            <img
              src={`${assetPathPrefix}/0cd592c7a7e0368e.png`}
              alt="A smiling man tapping his temple"
              className="absolute inset-0 size-full object-cover"
              onError={() => setReactionFailed(true)}
            />
          )}
        </div>
        <h2
          id="birthday-finale-heading"
          data-node-id="6:3198"
          className="absolute top-[9.9542%] left-[5.7214%] w-[89.3035%] font-card-caveat text-[7.9602cqw] leading-[normal] font-normal break-words text-black"
        >
          Sad to say that you’re officially too old for dicapirio
        </h2>
        <div
          data-node-id="6:3199"
          className="absolute top-[36.3844%] left-[13.9303%] grid h-[39.3593%] w-[81.0945%] place-items-center overflow-hidden"
        >
          {photoFailed ? (
            <p role="status" className="px-3 text-center text-sm text-neutral-700">The toast photo couldn’t load.</p>
          ) : (
            <img
              src={`${assetPathPrefix}/birthday-toast.png`}
              alt="Leonardo DiCaprio raising a glass in a toast"
              className="absolute inset-0 size-full object-cover"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>
        {stickerFailed ? (
          <p role="status" className="absolute bottom-0 left-0 px-3 py-2 text-sm text-neutral-700">The party sticker couldn’t load.</p>
        ) : (
          <img
            data-node-id="6:3151"
            src={`${assetPathPrefix}/6f3acec8f6af1aca.png`}
            alt=""
            className="pointer-events-none absolute bottom-0 left-0 h-[24.2563%] w-[41.5423%] object-cover"
            onError={() => setStickerFailed(true)}
          />
        )}
      </div>
      <a
        href="#birthday-celebration"
        aria-label="Scroll to the fifth birthday card page"
        className="absolute bottom-0 left-1/2 z-10 grid size-12 -translate-x-1/2 place-items-center text-xl font-medium text-neutral-700 hover:text-black"
      >
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

const celebrationStickers = [
  { id: '5:3106', file: '093b9d11fb21ce91.png', x: -11.181, y: 660.245, w: 187.021, h: 223.513, rotate: 4.14 },
  { id: '6:3130', file: '6b4c242a294afc33.png', x: 141.2905, y: 618.703, w: 167.946, h: 286.907, rotate: 28.71 },
]

const confettiColors = ['#f04d78', '#2655bd', '#f7b820', '#198566', '#9a4fca']
const confettiColumns = 20
const confettiRows = 14
const confettiPieces = Array.from({ length: confettiColumns * confettiRows }, (_, index) => {
  // Stagger the destinations across the entire section, not just the card artwork.
  const x = (index % confettiColumns + 0.16 + ((index * 13) % 9) / 14) * (100 / confettiColumns)
  const y = (Math.floor(index / confettiColumns) + ((index * 7) % 11) / 13) * (100 / confettiRows)
  const launchX = index % 2 === 0 ? 24 : 76
  return {
    left: `${x}%`,
    top: `${y}%`,
    width: `${6 + index % 8}px`,
    height: `${8 + index % 10}px`,
    backgroundColor: confettiColors[(index + Math.floor(index / confettiColumns)) % confettiColors.length],
    borderRadius: index % 3 === 0 ? '50%' : '1px',
    '--confetti-launch-x': `${launchX - x}cqw`,
    '--confetti-launch-y': `${52 - y}cqh`,
    '--confetti-drift': `${((index * 5) % 13) - 6}cqw`,
    '--confetti-drop': `${11 + index % 13}cqh`,
    '--confetti-spin': `${(index % 2 ? -1 : 1) * (180 + (index % 12) * 43)}deg`,
  } as CSSProperties
})

function BirthdayCelebration() {
  const sectionRef = useRef<HTMLElement>(null)
  const [celebrate, setCelebrate] = useState(false)
  const [stickerFailed, setStickerFailed] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setCelebrate(true)
      observer.disconnect()
    }, { threshold: 0.72 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="birthday-celebration"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="birthday-celebration-heading"
      className="relative grid min-h-dvh w-full place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-700"
    >
      <div
        data-node-id="6:3200"
        className="relative aspect-[402/874] w-full max-w-[calc(100dvh*402/874)] overflow-hidden [container-type:inline-size]"
      >
        <h2
          id="birthday-celebration-heading"
          data-node-id="6:3201"
          className="absolute top-[39.016%] left-[50.1244%] w-[89.3035%] -translate-x-1/2 text-center font-card-caveat text-[7.9602cqw] leading-[normal] font-normal break-words text-black"
        >
          Have a Amazing day and year Ahead. Wishing you the best!!!!
          <br aria-hidden="true" />
          <br aria-hidden="true" />
          Hope you like the gift!!!!!!!!!!!!
        </h2>
        {celebrationStickers.map((sticker) => (
          <img
            key={sticker.id}
            data-node-id={sticker.id}
            src={`${assetPathPrefix}/${sticker.file}`}
            alt=""
            className="pointer-events-none absolute object-cover"
            style={{
              left: `${(sticker.x / coverWidth) * 100}%`,
              top: `${(sticker.y / coverHeight) * 100}%`,
              width: `${(sticker.w / coverWidth) * 100}%`,
              height: `${(sticker.h / coverHeight) * 100}%`,
              rotate: `${sticker.rotate}deg`,
            }}
            onError={() => setStickerFailed(true)}
          />
        ))}
        {stickerFailed && (
          <p role="status" className="absolute right-0 bottom-0 bg-white px-3 py-2 text-sm text-neutral-700">
            Some party stickers couldn’t load.
          </p>
        )}
      </div>
      {celebrate && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden [container-type:size] motion-reduce:hidden"
          onAnimationEnd={() => setCelebrate(false)}
        >
          {confettiPieces.map((style, index) => (
            <span key={index} className="absolute motion-safe:animate-confetti-pop" style={style} />
          ))}
        </div>
      )}
    </section>
  )
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !window.location.hash)
  const skipRef = useRef<HTMLButtonElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    if (!showIntro) {
      if (restoreFocus.current) mainRef.current?.focus({ preventScroll: true })
      return
    }
    const timer = window.setTimeout(() => {
      restoreFocus.current = document.activeElement === skipRef.current
      setShowIntro(false)
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [showIntro])

  return (
    <>
      {showIntro && (
        <section aria-labelledby="birthday-intro-title" className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-[#fff9f2] px-5 py-6 text-[#33202b]">
          <div className="grid w-full max-w-sm justify-items-center gap-4 rounded-3xl border border-[#edcbd5] bg-white px-6 py-8 text-center shadow-sm">
            <img src={`${assetPathPrefix}/4052c698b87f0053.png`} alt="" className="size-[clamp(3rem,14dvh,6rem)] object-contain motion-safe:animate-note-sticker" />
            <h1 id="birthday-intro-title" className="font-card-caveat text-4xl leading-none">Happy 25th, Rashmi!</h1>
            <blockquote className="font-card-caveat text-3xl leading-tight">“I’m a little bit Alexis.”</blockquote>
            <p className="text-sm">— Alexis, <cite>Schitt’s Creek</cite></p>
            <p role="status" className="text-sm">Getting your birthday card ready…</p>
            <div aria-hidden="true" className="h-2 w-full max-w-48 overflow-hidden rounded-full bg-[#f4e0e7] motion-reduce:hidden">
              <div className="h-full origin-left rounded-full bg-[#a32953] motion-safe:animate-birthday-loading" />
            </div>
            <button
              ref={skipRef}
              type="button"
              className="min-h-11 px-4 text-sm font-semibold underline underline-offset-4"
              onClick={() => {
                restoreFocus.current = true
                setShowIntro(false)
              }}
            >
              Skip intro
            </button>
          </div>
        </section>
      )}
      <main ref={mainRef} tabIndex={-1} inert={showIntro} className="w-full bg-white">
        <Cover />
        <BirthdayNote />
        <BirthdayReels />
        <BirthdayFinale />
        <BirthdayCelebration />
      </main>
    </>
  )
}
