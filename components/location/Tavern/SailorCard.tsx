import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import type { Character } from "@/constants/characters"
import { formatGold } from "@/utils/number"

type Props = {
  character: Character
  fee: number
  disabled: boolean
  onRecruit: () => void
}

const SailorCard = ({ character, fee, disabled, onRecruit }: Props) => (
  <Card className="w-full flex-row items-center gap-4 px-4 py-4">
    {/* The portraits are square, so the circle shows the whole face */}
    <div className="border-border relative size-16 shrink-0 overflow-hidden rounded-full border select-none">
      <Image
        src={character.image}
        alt={character.name}
        fill
        sizes="64px"
        className="object-cover"
      />
    </div>

    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <CardTitle className="font-serif text-lg font-semibold">
        {character.name}
      </CardTitle>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground text-sm">
          {character.age} years old
        </span>

        <Badge variant="secondary" className="text-xs">
          Signing fee: {formatGold(fee)}
        </Badge>
      </div>
    </div>

    <Button disabled={disabled} onClick={onRecruit}>
      Recruit
    </Button>
  </Card>
)

export default SailorCard
