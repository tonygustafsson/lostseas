import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import Sounds from "./Sounds"

const meta = {
  title: "Editors/Sounds",
  component: Sounds,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Sounds>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: "Sounds",
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Music")).toBeInTheDocument()
    await expect(canvas.getByText("Ambience")).toBeInTheDocument()
    await expect(canvas.getByText("Sound effects")).toBeInTheDocument()

    await expect(
      canvas.getByRole("button", { name: "Play victory" })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: "victory-speech7" })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: "Harbor 1" })
    ).toBeInTheDocument()
  },
}
