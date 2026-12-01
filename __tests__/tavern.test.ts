import { existsSync } from "node:fs"
import { join } from "node:path"

import { describe, expect, it } from "vitest"

import { CHARACTERS } from "@/constants/characters"
import {
  getTavernItemText,
  RECRUIT_FEE,
  TAVERN_ITEMS,
} from "@/constants/tavern"
import { getRecruitFee, shuffleCharacters } from "@/utils/tavern"

import { createSeededRandom } from "./helpers/seededRandom"

describe("shuffleCharacters", () => {
  it("never contains the excluded character", () => {
    CHARACTERS.forEach((character) => {
      const result = shuffleCharacters(
        character.id,
        "England",
        createSeededRandom(1).int
      )

      expect(result.some((c) => c.id === character.id)).toBe(false)
    })
  })

  it("has no duplicates and contains every other character", () => {
    const excluded = CHARACTERS[0].id
    const ids = shuffleCharacters(
      excluded,
      "France",
      createSeededRandom(2).int
    ).map((c) => c.id)

    expect(new Set(ids).size).toBe(ids.length)
    expect([...ids].sort()).toEqual(
      CHARACTERS.filter((c) => c.id !== excluded)
        .map((c) => c.id)
        .sort()
    )
  })

  it("keeps everyone when nothing is excluded", () => {
    expect(
      shuffleCharacters(undefined, undefined, createSeededRandom(3).int)
    ).toHaveLength(CHARACTERS.length)
  })

  it("is replayable with the same seed and differs between seeds", () => {
    const order = (seed: number) =>
      shuffleCharacters(undefined, "Spain", createSeededRandom(seed).int).map(
        (c) => c.id
      )

    expect(order(5)).toEqual(order(5))
    expect(order(5)).not.toEqual(order(6))
  })

  it("mostly puts the town's nation first but mixes in others", () => {
    const nations: Nation[] = ["England", "France", "Spain", "Holland"]
    const shown = 4
    let local = 0
    let total = 0
    let foreignSeen = false

    nations.forEach((nation) => {
      for (let seed = 1; seed <= 50; seed++) {
        shuffleCharacters(undefined, nation, createSeededRandom(seed).int)
          .slice(0, shown)
          .forEach((c) => {
            total++

            if (c.nationality === nation) {
              local++
            } else {
              foreignSeen = true
            }
          })
      }
    })

    expect(local / total).toBeGreaterThan(0.6)
    expect(local / total).toBeLessThan(0.9)
    expect(foreignSeen).toBe(true)
  })
})

describe("getTavernItemText", () => {
  const nations: Nation[] = ["England", "France", "Spain", "Holland"]
  const items = Object.keys(TAVERN_ITEMS) as (keyof typeof TAVERN_ITEMS)[]

  it("gives every nation a label and description for every item", () => {
    nations.forEach((nation) => {
      items.forEach((item) => {
        const { label, description } = getTavernItemText(item, nation)

        expect(label.length).toBeGreaterThan(0)
        expect(description.length).toBeGreaterThan(0)
      })
    })
  })

  it("gives every nation its own supper, wine and rum", () => {
    nations.forEach((nation) => {
      ;(["supper", "wine", "spirits"] as const).forEach((item) => {
        const text = getTavernItemText(item, nation)

        expect(text.label).not.toBe(TAVERN_ITEMS[item].label)
        expect(text.description).not.toBe(TAVERN_ITEMS[item].description)
      })
    })
  })

  it("gives every local item a picture that exists", () => {
    nations.forEach((nation) => {
      items.forEach((item) => {
        const { image } = getTavernItemText(item, nation)

        expect(image, `${nation} ${item}`).toBeDefined()
        expect(
          existsSync(join(process.cwd(), "public", image ?? "")),
          `${nation} ${item}: ${image}`
        ).toBe(true)
      })
    })
  })

  it("falls back to the generic text when the map has no entry", () => {
    const { label, description } = getTavernItemText(
      "supper",
      "Unknown" as Nation
    )

    expect(label).toBe(TAVERN_ITEMS["supper"].label)
    expect(description).toBe(TAVERN_ITEMS["supper"].description)
  })
})

describe("getRecruitFee", () => {
  it("takes the age off the base fee", () => {
    expect(getRecruitFee({ age: 21 })).toBe(RECRUIT_FEE - 21)
    expect(getRecruitFee({ age: 68 })).toBe(RECRUIT_FEE - 68)
  })

  it("never costs less than 1", () => {
    expect(getRecruitFee({ age: RECRUIT_FEE })).toBe(1)
    expect(getRecruitFee({ age: RECRUIT_FEE + 100 })).toBe(1)
  })

  it("makes every registration character cost something", () => {
    CHARACTERS.forEach((character) => {
      expect(getRecruitFee(character)).toBeGreaterThan(0)
      expect(getRecruitFee(character)).toBeLessThanOrEqual(RECRUIT_FEE)
    })
  })
})
