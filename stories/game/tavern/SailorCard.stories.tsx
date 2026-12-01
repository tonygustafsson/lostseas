import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import SailorCard from "@/components/location/Tavern/SailorCard"
import { CHARACTERS } from "@/constants/characters"
import { getRecruitFee } from "@/utils/tavern"

const characters = Object.fromEntries(CHARACTERS.map((c) => [c.name, c]))

const meta = {
  title: "game/Tavern/SailorCard",
  component: SailorCard,
  args: {
    character: CHARACTERS[0],
    fee: getRecruitFee(CHARACTERS[0]),
    disabled: false,
    onRecruit: fn(),
  },
  argTypes: {
    character: {
      control: "select",
      options: Object.keys(characters),
      mapping: characters,
    },
    fee: { control: { type: "number", min: 0 } },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SailorCard>
export default meta
type Story = StoryObj<typeof meta>

export const SailorCardStory: Story = { name: "SailorCard" }
