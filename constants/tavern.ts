export const TAVERN_ITEMS = {
  supper: {
    label: "Serve supper",
    action: "Serve supper",
    price: 25,
    healthIncrease: 25,
    moodIncrease: 3,
    description:
      "Pile the table with steaming stew and crusty bread as hungry deckhands trade tales of storms and sea monsters.",
  },
  wine: {
    label: "Pour the wine",
    action: "Pour the drink",
    price: 35,
    healthIncrease: 0,
    moodIncrease: 5,
    description:
      "Fill the goblets with ruby wine and toast lost treasures, narrow escapes, and the captain's wildly exaggerated exploits.",
  },
  spirits: {
    label: "Pass the rum",
    action: "Pour the drink",
    price: 70,
    healthIncrease: 0,
    moodIncrease: 10,
    description:
      "Pass around a bottle of fiery rum until the shanties grow louder and every sailor swears they could captain the ship.",
  },
}

type TavernItem = keyof typeof TAVERN_ITEMS
export type TavernText = {
  label: string
  description: string
  image?: string
}

/**
 * Local names for the drinks and food, picked by the nation of the town.
 * Keys, prices and effects stay in TAVERN_ITEMS. A missing entry uses its text.
 */
const TAVERN_MENU: Partial<
  Record<Nation, Partial<Record<TavernItem, TavernText>>>
> = {
  England: {
    supper: {
      label: "Mutton pie",
      image: "/img/cards/tavern/mutton-pie.png",
      description:
        "Bring out hot mutton pies with golden crusts and a jug of gravy while hungry deckhands trade tales of storms and sea monsters.",
    },
    wine: {
      label: "Claret",
      image: "/img/cards/tavern/claret.png",
      description:
        "Fill the tankards with good claret and drink to the Crown, to fair winds and to the captain's tallest tales.",
    },
    spirits: {
      label: "Bumbo",
      image: "/img/cards/tavern/bumbo.png",
      description:
        "Pass round the bumbo, rum cut with water and sweetened with sugar, until the shanties swell and every sailor claims a captain's berth.",
    },
  },
  France: {
    supper: {
      label: "Ragoût",
      image: "/img/cards/tavern/ragout.png",
      description:
        "Ladle out a rich ragoût with fresh bread and soft cheese while hungry deckhands trade tales of storms and sea monsters.",
    },
    wine: {
      label: "Bordeaux",
      image: "/img/cards/tavern/bordeaux.png",
      description:
        "Fill the goblets with deep red Bordeaux and toast the King, lost treasures and the captain's most glorious exploits.",
    },
    spirits: {
      label: "Tafia",
      image: "/img/cards/tavern/tafia.png",
      description:
        "Pass around the tafia, raw rum from the island sugar mills, until the songs grow bolder and every sailor swears he could command the ship.",
    },
  },
  Spain: {
    supper: {
      label: "Sancocho",
      image: "/img/cards/tavern/sancocho.png",
      description:
        "Ladle out a steaming sancocho of meat, plantain and cassava while hungry deckhands trade tales of storms and sea monsters.",
    },
    wine: {
      label: "Sherry",
      image: "/img/cards/tavern/sherry.png",
      description:
        "Fill the cups with sweet sherry from Jerez and toast the galleons, the silver fleet and the captain's grandest boasts.",
    },
    spirits: {
      label: "Aguardiente",
      image: "/img/cards/tavern/aguardiente.png",
      description:
        "Pass round the aguardiente, a fiery cane spirit, until the guitars play louder and every sailor believes he could be admiral.",
    },
  },
  Holland: {
    supper: {
      label: "Hachee",
      image: "/img/cards/tavern/hachee.png",
      description:
        "Dish up a hearty hachee of beef stewed with onions, cloves and vinegar while hungry deckhands trade tales of storms and sea monsters.",
    },
    wine: {
      label: "Rhenish",
      image: "/img/cards/tavern/rhenish.png",
      description:
        "Fill the glasses with pale Rhenish wine and toast the Company, honest trade and the captain's well stretched stories.",
    },
    spirits: {
      label: "Genever",
      image: "/img/cards/tavern/genever.png",
      description:
        "Pass around the genever, juniper gin from the Dutch distilleries, until the laughter fills the rafters and every sailor fancies himself a skipper.",
    },
  },
}

export const getTavernItemText = (
  item: TavernItem,
  nation: Nation
): TavernText => TAVERN_MENU[nation]?.[item] ?? TAVERN_ITEMS[item]

export const CARDS_PERCENTAGE_VALUES = [5, 10, 25, 50, 75, 100]
export const CARDS_PERCENTAGE_DEFAULT_VALUE = 10

/** Sailors waiting to be recruited on the first visit, rolled between these. */
export const RECRUIT_POOL_MIN = 0
export const RECRUIT_POOL_MAX = 3
export const RECRUIT_FEE = 250
