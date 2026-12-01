import { type Character, CHARACTERS } from "@/constants/characters"
import { RECRUIT_FEE } from "@/constants/tavern"
import type { RandomInt } from "@/utils/actions/types"
import { getRandomInt } from "@/utils/random"

export const getCardsBet = (percentage: number, gold: number) => {
  if (percentage === 100) return gold

  return Math.floor((percentage / 100) * gold)
}

/** A treatment needs a crew and must raise their health or mood. */
export const canTreatCrew = (
  crewMembers: CrewMembers,
  {
    healthIncrease,
    moodIncrease,
  }: { healthIncrease: number; moodIncrease: number }
) =>
  crewMembers.count > 0 &&
  ((healthIncrease > 0 && crewMembers.health < 100) ||
    (moodIncrease > 0 && crewMembers.mood < 100))

/** Older sailors ask for less. Never free, so the price always counts. */
export const getRecruitFee = (character: Pick<Character, "age">) =>
  Math.max(RECRUIT_FEE - character.age, 1)

// Chance in percent that the next sailor in line is from the town's own nation
const LOCAL_SAILOR_CHANCE = 75

/** Shuffles a copy of the list (Fisher-Yates). */
const shuffle = <T>(list: T[], randomInt: RandomInt) => {
  const copy = [...list]

  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(0, i)

    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }

  return copy
}

/**
 * Every character except the excluded one, in random order. Sailors from the
 * town's nation come first more often than not, but other nations are mixed in
 * since a harbour tavern is never one nation only.
 */
export const shuffleCharacters = (
  excludedCharacterId: string | undefined,
  nation: Nation | undefined,
  randomInt: RandomInt = getRandomInt
) => {
  const others = CHARACTERS.filter((c) => c.id !== excludedCharacterId)
  const local = shuffle(
    others.filter((c) => c.nationality === nation),
    randomInt
  )
  const foreign = shuffle(
    others.filter((c) => c.nationality !== nation),
    randomInt
  )
  const result: Character[] = []

  while (local.length > 0 || foreign.length > 0) {
    const takeLocal =
      local.length > 0 &&
      (foreign.length === 0 || randomInt(1, 100) <= LOCAL_SAILOR_CHANCE)
    const next = (takeLocal ? local : foreign).shift()

    if (next) {
      result.push(next)
    }
  }

  return result
}
