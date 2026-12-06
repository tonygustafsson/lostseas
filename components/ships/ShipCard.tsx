import Image from "next/image"

import ShipActions from "@/components/ships/ShipActions"
import ShipHealthBadge from "@/components/ships/ShipHealthBadge"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { SHIP_TYPES } from "@/constants/ship"
import { getCurrentDate } from "@/utils/date"

type Props = {
  ship: Ship
  /** Why the ship cannot be removed right now, if anything */
  removeBlocker?: string
  /** What removing the ship would cause, like leaving the fleet overloaded */
  removeWarning?: string
}

export default function ShipCard({
  ship,
  removeBlocker,
  removeWarning,
}: Props) {
  const shipInfo = SHIP_TYPES[ship.type]

  return (
    <Card className="@container min-w-0 gap-0 p-0">
      <div className="relative aspect-4/3 overflow-hidden select-none @sm:aspect-2/1">
        <Image
          src={`/img/cards/shipyard/${ship.type.toLowerCase()}.png`}
          alt=""
          fill
          sizes="(min-width: 640px) 256px, 100vw"
          className="object-cover"
        />

        <div className="via-card/70 to-card absolute inset-0 bg-linear-to-b from-transparent to-85%" />

        <span className="bg-background/80 absolute top-3 right-3 rounded-full backdrop-blur-sm">
          <ShipHealthBadge health={ship.health} />
        </span>

        <div className="absolute inset-x-4 bottom-3 flex flex-col gap-1">
          <p className="text-gold text-xs tracking-wide uppercase">
            {ship.type}
          </p>

          <h3 className="text-parchment font-serif text-2xl font-bold wrap-break-word">
            {ship.name}
          </h3>

          <p className="text-foreground/80 line-clamp-2 text-xs">
            {shipInfo.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-4 pt-2">
        <Badge variant="secondary">Cargo {shipInfo.cargoCapacity}</Badge>

        <Badge variant="secondary">
          Built {getCurrentDate(ship.createdDay)}
        </Badge>
      </div>

      <div className="p-4">
        <ShipActions
          shipId={ship.id}
          shipName={ship.name}
          shipType={ship.type}
          removeBlocker={removeBlocker}
          removeWarning={removeWarning}
        />
      </div>
    </Card>
  )
}
