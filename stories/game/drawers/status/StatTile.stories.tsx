import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { FaCoins } from "react-icons/fa"
import { GiProgression } from "react-icons/gi"

import StatTile from "@/components/StatTile"
import { Button } from "@/components/ui/button"

const meta = {
  title: "game/Drawers/Status/StatTile",
  component: StatTile,
  args: {
    label: "Gold",
    value: 2500,
    unit: "gold",
    icon: <FaCoins />,
  },
  argTypes: {
    icon: { control: false },
    actions: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-48">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatTile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutUnit: Story = {
  args: {
    label: "Score",
    value: 1240,
    unit: undefined,
    icon: <GiProgression />,
  },
}

export const WithActions: Story = {
  args: {
    label: "Repair kits",
    value: 3,
    unit: "kits",
    actions: (
      <Button variant="secondary" size="xs">
        Use
      </Button>
    ),
  },
}
