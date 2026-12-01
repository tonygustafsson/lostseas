import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import RecruitSailors from "@/components/location/Tavern/RecruitSailors"
import { CHARACTERS } from "@/constants/characters"
import { TOWNS } from "@/constants/locations"

import { player } from "../../fixtures"
import PlayerPreview from "../../PlayerPreview"

type Args = { town: Town; gold: number; pool: number; characterId: string }

// The first sailors of the town's nation, so the faces never change between renders
const getCandidates = (town: Town, characterId: string, pool: number) =>
  CHARACTERS.filter(
    (c) => c.id !== characterId && c.nationality === TOWNS[town].nation
  )
    .slice(0, pool)
    .map((c) => c.id)

// RecruitSailors reads the player from the query cache, so the args build one
const meta = {
  title: "game/Tavern/RecruitSailors",
  component: RecruitSailors,
  args: {
    town: "kingston",
    gold: 2500,
    pool: 3,
    characterId: CHARACTERS[0].id,
  },
  argTypes: {
    town: { control: "select", options: Object.keys(TOWNS) },
    gold: { control: { type: "number", min: 0 } },
    pool: { control: { type: "range", min: 0, max: 3 } },
    characterId: {
      control: "select",
      options: CHARACTERS.map((c) => c.id),
    },
  },
  render: ({ town, gold, pool, characterId }) => (
    <PlayerPreview
      key={`${town}-${gold}-${pool}-${characterId}`}
      data={{
        ...player,
        character: {
          ...player.character,
          town,
          location: "Tavern",
          gold,
          characterId,
        },
        locationStates: {
          tavern: {
            visited: true,
            noOfSailors: 0,
            isHostile: false,
            recruitCandidates: getCandidates(town, characterId, pool),
          },
        },
      }}
    >
      <RecruitSailors />
    </PlayerPreview>
  ),
} satisfies Meta<Args>
export default meta
type Story = StoryObj<typeof meta>

export const RecruitSailorsStory: Story = { name: "RecruitSailors" }
