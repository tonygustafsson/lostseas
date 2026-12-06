"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

import useModal from "@/app/stores/modals"
import { Button } from "@/components/ui/button"

const SCREENSHOTS = [
  { id: "harbor", title: "Harbor", alt: "The harbor of Kingston" },
  {
    id: "voyage-map",
    title: "Voyage",
    alt: "Sailing across the map to the next town",
  },
  {
    id: "ship-battle",
    title: "Ship battle",
    alt: "Fighting a ship met at sea",
  },
  {
    id: "tavern",
    title: "Tavern",
    alt: "Buying supper and drinks at the tavern",
  },
  {
    id: "npc-conversation",
    title: "Conversation",
    alt: "Talking to a sailor at the tavern",
  },
  {
    id: "general-store",
    title: "General store",
    alt: "Stocking up on food and water at the general store",
  },
  {
    id: "market-barter-goods",
    title: "Barter goods",
    alt: "Trading barter goods at the market",
  },
  {
    id: "market-apothecary",
    title: "Apothecary",
    alt: "Buying remedies at the market apothecary",
  },
  {
    id: "shipyard",
    title: "Shipyard",
    alt: "Buying ships at the shipyard",
  },
  {
    id: "ventures",
    title: "Ventures",
    alt: "Investing in trading voyages",
  },
  {
    id: "governors-hall",
    title: "Governor's Hall",
    alt: "Meeting the governor",
  },
  { id: "status", title: "Status", alt: "The character status" },
] as const

const BUTTON_CLASS_NAME =
  "cursor-pointer overflow-hidden rounded-xl border border-border bg-black/30 focus-visible:ring-2 focus-visible:ring-gold-light"
const IMAGE_CLASS_NAME = "aspect-[1677/1318] w-full object-cover"
const ARROW_CLASS_NAME =
  "absolute inset-y-0 my-auto rounded-full bg-background/80 backdrop-blur-sm"

const ScreenshotCarousel = ({ startIndex }: { startIndex: number }) => {
  const [index, setIndex] = useState(startIndex)
  const { id, title, alt } = SCREENSHOTS[index]

  const step = (direction: 1 | -1) => {
    setIndex((i) => (i + direction + SCREENSHOTS.length) % SCREENSHOTS.length)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        step(-1)
      } else if (e.key === "ArrowRight") {
        step(1)
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="-mx-6 flex h-full flex-col justify-center gap-2 md:mx-0">
      <div className="relative">
        <Image
          key={id}
          src={`/img/screenshots/${id}.png`}
          width={1677}
          height={1318}
          sizes="(max-width: 767px) 1280px, 95vw"
          alt={alt}
          className="h-auto w-full rounded-lg md:max-h-[calc(95vh-13rem)] md:object-contain"
        />

        <Button
          variant="secondary"
          size="icon-lg"
          aria-label="Previous screenshot"
          className={`${ARROW_CLASS_NAME} left-2`}
          onClick={() => step(-1)}
        >
          <ChevronLeft />
        </Button>

        <Button
          variant="secondary"
          size="icon-lg"
          aria-label="Next screenshot"
          className={`${ARROW_CLASS_NAME} right-2`}
          onClick={() => step(1)}
        >
          <ChevronRight />
        </Button>
      </div>

      <p className="text-muted-foreground text-center text-sm">
        {title} ({index + 1} of {SCREENSHOTS.length})
      </p>
    </div>
  )
}

const Screenshots = () => {
  const { setModal } = useModal()

  const openCarousel = (startIndex: number) => {
    setModal({
      id: "screenshot",
      title: "Screenshots",
      fullWidth: true,
      content: <ScreenshotCarousel startIndex={startIndex} />,
    })
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {SCREENSHOTS.map((screenshot, index) => (
        <button
          key={screenshot.id}
          type="button"
          aria-label={`View ${screenshot.title.toLowerCase()} screenshot`}
          className={BUTTON_CLASS_NAME}
          onClick={() => openCarousel(index)}
        >
          <Image
            width={200}
            height={157}
            src={`/img/screenshots/${screenshot.id}.png`}
            alt={screenshot.alt}
            className={IMAGE_CLASS_NAME}
          />
        </button>
      ))}
    </div>
  )
}

export default Screenshots
