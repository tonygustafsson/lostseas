import { CHARACTERS } from "@/constants/characters"
import { useGetPlayer } from "@/hooks/queries/usePlayer"
import { useTavern } from "@/hooks/queries/useTavern"
import { formatGold } from "@/utils/number"
import { getRecruitFee } from "@/utils/tavern"

import { Button } from "../../ui/button"
import SailorCard from "./SailorCard"

const RecruitSailors = () => {
  const { data: player } = useGetPlayer()
  const { recruitSailor, isRecruitingSailor } = useTavern()

  // The candidates are saved with the tavern, so nothing is shuffled here
  const candidates = (
    player?.locationStates?.tavern?.recruitCandidates ?? []
  ).flatMap((id) => CHARACTERS.find((c) => c.id === id) ?? [])
  const gold = player?.character.gold ?? 0
  const totalFee = candidates.reduce((sum, c) => sum + getRecruitFee(c), 0)
  const cannotAffordAll = gold < totalFee

  // Nobody is looking for a ship, so the Bar shows only the drinks
  if (candidates.length === 0) {
    return null
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-serif text-2xl">Sailors looking for a ship</h3>

        {candidates.length > 1 && (
          <Button
            size="sm"
            variant="secondary"
            disabled={cannotAffordAll || isRecruitingSailor}
            onClick={() =>
              recruitSailor({ characterIds: candidates.map((c) => c.id) })
            }
          >
            Recruit all ({formatGold(totalFee)})
          </Button>
        )}
      </div>

      <p className="text-muted-foreground text-sm">
        These sailors are looking for a ship. Pay the signing fee and they join
        your crew. A fresh batch turns up after every voyage.
      </p>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {candidates.map((character) => (
          <SailorCard
            key={character.id}
            character={character}
            fee={getRecruitFee(character)}
            disabled={gold < getRecruitFee(character) || isRecruitingSailor}
            onRecruit={() => recruitSailor({ characterIds: [character.id] })}
          />
        ))}
      </div>
    </section>
  )
}

export default RecruitSailors
