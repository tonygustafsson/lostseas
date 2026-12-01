# Tavern redesign

## Intent

The tavern only tops up crew mood and health, and mood and health can already be fixed elsewhere. The drinks are a price ladder, the menu is the same in every town and nothing links the tavern to crew. The tavern should be where you find crew and where the local drink is served.

## Goals

- Recruit sailors on purpose, one at a time, from a limited pool per town.
- Each recruit has a name, age and portrait from the registration characters.
- Drinks keep their effects but are named and described per nation.
- Rename the Buy tab to "Bar".

## Non-goals

- Quests and the regular you can talk to stay as they are.
- The card game stays as it is.
- The drink card layout stays. The images are blanked for now and the user adds new ones later.
- No new town building.
- No stored sailor identities. Names and faces are cosmetic.

## Anti-goals

- Breaking saved games.
- Making the random sailor visit (free recruits and brawls) pointless. It stays untouched.

## Approaches

Recruiting:

1. One sailor per card (chosen). A few candidates at the bar, each with a face and a fee.
2. Amount buttons (+1, +5, all). Quicker, but the names and faces would not feel like recruits.
3. Small groups per candidate. Scales better, but the name only stands for the group.

Placement: recruiting sits under the drinks on the Bar tab. A separate Recruit tab was rejected because four tabs would not fit on mobile.

Menu: reuse the three items and images and change only names and descriptions per nation (chosen, the user did not object). New drinks per nation would need new art.

## Design

Tabs: Bar, Play cards and the regular (unchanged, only shown when a regular exists).

Bar tab: the drink cards, then a "Sailors looking for a ship" section. The UI says recruit and signing fee, since the sailors stay with you. Code names keep recruit.

Pool:

- `TavernState` gets `recruitCandidates: string[]`, the character ids of the sailors for recruit. They are rolled when the tavern state is created (`createTavernState` in `utils/actions/character.ts`): the size between `RECRUIT_POOL_MIN` and `RECRUIT_POOL_MAX`, then the first that many of `shuffleCharacters`.
- That state is cleared when you sail (`sea.ts`), so the sailors refill every time you come back from sea, like the market and the sailor visit.
- A tavern state without `recruitCandidates` has nobody for recruit until you sail.

Recruiting:

- New pure action `recruitSailor` in `utils/actions/tavern.ts` returning an `ActionResult`. It takes `characterIds`, a non-empty list without duplicates, and checks you are at the Tavern, that every id is in `recruitCandidates` and you can pay the fee for all of them (all or nothing). It then takes the total fee, adds that many to `crewMembers.count` and removes exactly those ids from `recruitCandidates`. A "Recruit all" button sends every candidate in one request. Mood and health are untouched.
- Thin API route and a hook in `hooks/queries/useTavern.ts`, following the existing tavern routes.
- Recruiting may take you over what your fleet can hold, like free recruits already can. The advisor warning `TOO_MANY_CREW` covers it.

Candidates:

- Show all of `recruitCandidates` (at most `RECRUIT_POOL_MAX`).
- Picked from `CHARACTERS`, excluding the player's own `characterId`, with no duplicates. About three in four are from the nation of the town, the rest are mixed.
- Saved with the tavern state, so nothing random happens at render and the same faces stay for the whole stay in town, also after a reload.
- Each card shows portrait, name, age and the fee. Recruiting one removes it from the saved list and the next candidate steps up until none are left. With none left the whole section is hidden.

Local menu:

- The drink card images are left blank for now. The image area keeps its height so the cards look the same, and the user adds new pictures afterwards. Make that easy to fill in (one place per drink), and do not delete the old files.
- Keys, prices and effects of `TAVERN_ITEMS` stay, since the guide table and the action read them.
- The card title is only the local dish or drink, with no verb. The button and the toasts use the generic action label from `TAVERN_ITEMS`.
- Add a per-nation label and description for the supper, the wine and the rum, picked by the nation of the town (a local dish for the supper). Fall back to the current text, which the guide table and logs also use.

## Left to the builder (my calls)

- Pool size, 0 to 3, and the base fee (250). A sailor asks `getRecruitFee` = base minus age, never below 1, so older sailors cost less. The action, the UI and the bot all use that helper. Crew should mostly come from free sailors and victories, so recruiting is an extra and some visits have nobody. Check with `npm run autoplay` so recruiting does not make recruiting trivial or useless.
- The drink names per nation, so they fit 1715.
- Whether the fee is flat or scales with crew size.

## Also update

- Guide chapters `Crew.tsx` (tavern and finding sailors) and `Towns.tsx`, with no exact figures.
- Check the Log book and Statistics for a recruit entry (the action should log with the existing `crew` log type).
- Storybook: a story for the recruit section with every property controllable (pool size, gold, own character), and a town control on the `ShopItem` story to check each nation's text.
- Vitest: action tests with `createTestPlayer` and `createSeededRandom` (not at tavern, not a candidate, no gold, success, old save without `recruitCandidates`), and a test that the own character is never shown.
- Lint and format when done.
