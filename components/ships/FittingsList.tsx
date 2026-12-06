"use client"

import useModal from "@/app/stores/modals"
import MerchandiseIcon from "@/components/MerchandiseIcon"
import RepairShipForm from "@/components/ships/RepairShipForm"
import StatTile from "@/components/StatTile"
import { Button } from "@/components/ui/button"
import { MERCHANDISE } from "@/constants/merchandise"
import { useGetPlayer } from "@/hooks/queries/usePlayer"
import { capitalize } from "@/utils/string"

export default function FittingsList() {
  const { data: player } = useGetPlayer()
  const { setModal } = useModal()

  if (!player) {
    return null
  }

  const hasDamagedShips = Object.values(player.ships || {}).some(
    (ship) => ship.health < 100
  )

  return (
    <div className="grid grid-cols-2 gap-4">
      {(["cannons", "repairKits"] as const).map((item) => {
        const quantity = player.inventory?.[item] ?? 0

        return (
          <StatTile
            key={item}
            label={item === "repairKits" ? "Repair kits" : capitalize(item)}
            value={quantity}
            unit={
              quantity === 1
                ? MERCHANDISE[item].singleUnit
                : MERCHANDISE[item].unit
            }
            icon={<MerchandiseIcon item={item} />}
            actions={
              item === "repairKits" && (
                <Button
                  variant="secondary"
                  size="xs"
                  disabled={quantity === 0 || !hasDamagedShips}
                  onClick={() =>
                    setModal({
                      id: "repairShip",
                      title: "Use repair kits",
                      content: <RepairShipForm />,
                    })
                  }
                >
                  Use
                </Button>
              )
            }
          />
        )
      })}
    </div>
  )
}
