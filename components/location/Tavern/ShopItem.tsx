import Image from "next/image"

import MerchandiseIcon from "@/components/MerchandiseIcon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TOWNS } from "@/constants/locations"
import {
  getTavernItemText,
  TAVERN_ITEMS,
  type TavernText,
} from "@/constants/tavern"
import { useTavern } from "@/hooks/queries/useTavern"
import { cn } from "@/lib/utils"
import { formatGold } from "@/utils/number"
import { canTreatCrew } from "@/utils/tavern"

type Props = {
  player?: Player
  item: keyof typeof TAVERN_ITEMS
}

const ShopItem = ({ player, item }: Props) => {
  const { treatCrew } = useTavern()

  const merchandise = TAVERN_ITEMS[item]
  const town = player?.character.town
  const text: TavernText = town
    ? getTavernItemText(item, TOWNS[town].nation)
    : merchandise
  const price = merchandise.price * (player?.crewMembers.count || 0)
  const cannotAfford = !!player && price > player.character.gold
  const cannotHelp = !player || !canTreatCrew(player.crewMembers, merchandise)

  const handleTreatCrew = () => {
    treatCrew({ item })
  }

  return (
    <Card
      className={cn(
        "@container relative w-full max-w-sm gap-0 py-0",
        cannotHelp && "cursor-not-allowed opacity-50"
      )}
      aria-disabled={cannotHelp}
    >
      {/* The picture fades into the card, without one the card has no empty space on top */}
      {text.image && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-0 aspect-4/3 overflow-hidden select-none">
            <Image
              src={text.image}
              alt={text.label}
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-80"
            />

            <div className="via-card/10 to-card absolute inset-0 bg-linear-to-b from-transparent" />
          </div>

          <div className="aspect-4/3 shrink-0" aria-hidden="true" />
        </>
      )}

      <CardHeader
        className={cn(
          "relative z-10 flex-1 gap-2 rounded-t-2xl px-4 py-4",
          text.image && "-mt-12"
        )}
      >
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="border-gold/60 bg-background text-gold flex size-11 shrink-0 items-center justify-center rounded-full border @max-[250px]:size-9 [&_svg]:size-6 @max-[250px]:[&_svg]:size-5"
          >
            <MerchandiseIcon item={item} />
          </span>

          <CardTitle className="min-w-0 flex-1 font-serif text-xl font-semibold @max-[250px]:text-base">
            {text.label}
          </CardTitle>
        </div>

        <div className="text-muted-foreground text-sm">
          <p>{text.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Price: {formatGold(price)}</Badge>

            {merchandise.healthIncrease > 0 && (
              <Badge className="bg-success/10 text-success">
                Health +{merchandise.healthIncrease}
              </Badge>
            )}

            {merchandise.moodIncrease > 0 && (
              <Badge className="bg-success/10 text-success">
                Mood +{merchandise.moodIncrease}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 flex flex-col gap-2 px-4 pt-0 pb-4 text-sm">
        {cannotAfford && (
          <p className="text-error text-xs">You cannot afford this</p>
        )}

        <Button
          size="sm"
          onClick={handleTreatCrew}
          disabled={cannotAfford || cannotHelp}
        >
          {merchandise.action}
        </Button>
      </CardContent>
    </Card>
  )
}

export default ShopItem
