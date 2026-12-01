import { TAVERN_ITEMS } from "@/constants/tavern"
import { useGetPlayer } from "@/hooks/queries/usePlayer"

import RecruitSailors from "./RecruitSailors"
import ShopItem from "./ShopItem"

const TavernBar = () => {
  const { data: player } = useGetPlayer()

  return (
    <div className="flex w-full flex-col gap-16">
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Object.keys(TAVERN_ITEMS).map((item) => (
          <ShopItem
            key={`tavern-item-${item}`}
            item={item as keyof typeof TAVERN_ITEMS}
            player={player}
          />
        ))}
      </div>

      <RecruitSailors />
    </div>
  )
}

export default TavernBar
