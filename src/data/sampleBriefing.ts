import type { TopicBriefing } from "../types";

import theDramaImg1 from "../assets/the_drama_1.jpg";
import theDramaImg2 from "../assets/the_drama_2.jpg";
import artemisImg1 from "../assets/artimidis_2_1.jpg";
import artemisImg2 from "../assets/artimidis_2_2.jpg";
import pokemonImg1 from "../assets/pokemon_1.jpg";
import pokemonImg2 from "../assets/pokemon_2.jpg";
import theDramaVideo from "../assets/the_drama_video.mp4";
import artemisVideo from "../assets/artemis_2_video.mp4";
import pokemonVideo from "../assets/pokemon_video.mp4";

// ── THE DRAMA ───────────────────────────────────────────────────────────
export const theDramaBriefing: TopicBriefing = {
  topic: "the drama",
  title: "The Drama",
  timestamp: "2026-04-13T10:00:00Z",
  content_type: "movie",
  date: "2026-04-03",
  grid: {
    columns: 6,
    row_height: 120,
  },
  blocks: [
    {
      id: "drama_02",
      type: "video",
      col: 3,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "THE DRAMA — STORYLINE & CRAFT",
      hover_body:
        "Borgli blends psychological horror with uneasy comedy as an engaged couple spirals after a devastating confession during a pre-wedding party game.",
      url: theDramaVideo,
      source: "A24 / YOUTUBE",
      figure_id: "VID.01",
      tags: ["movie", "trailer", "borgli"],
      importance: "secondary",
      context: {
        overview:
          "The Drama is a 2026 romantic dark comedy from A24, directed and written by Kristoffer Borgli, the filmmaker behind Dream Scenario. Starring Zendaya as Emma Harwood, a bookstore clerk, and Robert Pattinson as Charlie Thompson, a British museum director, the film follows an engaged couple whose relationship is thrown into chaos just days before their wedding. Produced by Ari Aster's Square Peg banner, it premiered on March 17 at the DGA Theater Complex in Los Angeles before its wide release on April 3.",
        detail:
          "The story centers on Emma and Charlie as they finalize wedding preparations with their closest friends — maid of honor Rachel (Alana Haim) and best man Mike (Mamoudou Athie). During a wine-fueled party game where each person confesses the worst thing they've ever done, Emma reveals a secret so devastating that it threatens to unravel everything. What follows is a descent into couples therapy, pointed arguments, emotional manipulation, and uneasy attempts at reconciliation, all wrapped in Borgli's signature blend of psychological tension and dark humor.",
        reviews:
          "The Drama holds a 77% on Rotten Tomatoes from 232 critics and a 59 on Metacritic, indicating mixed-to-positive reception. Audiences gave it a B on CinemaScore. The Rotten Tomatoes consensus reads: 'Flirting with complex themes, The Drama walks a tonal tightrope with impressive poise thanks to career-highlight performances by Robert Pattinson and Zendaya.' Deadline's Pete Hammond called it 'darkly funny, yet explosively honest' and singled out Pattinson's 'career-best performance.' The Guardian said the film 'delivers on its promise,' and ScreenRant wrote that the movie is 'much more than its twist.' On the negative side, Roger Ebert's review argued Borgli handles Emma's psychological, gendered, and racial complications too flatly, Slate's spoiler review called the central twist 'disastrous,' and Nikki Gemmell in The Australian gave it 1 out of 5, calling the script 'dishonest and repulsive.' Despite the split, box office has been strong — over $43 million worldwide against a $28 million budget.",
      },
    },
    {
      id: "drama_01",
      type: "image",
      col: 0,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "THE DRAMA — OVERVIEW",
      hover_body:
        "An A24 romantic dark comedy starring Zendaya and Robert Pattinson, written and directed by Kristoffer Borgli. Released April 3, 2026.",
      url: theDramaImg1,
      source: "A24",
      figure_id: "FIG.01",
      tags: ["movie", "a24", "romance", "drama"],
      importance: "primary",
      context: {
        overview:
          "The Drama is a 2026 romantic dark comedy from A24, directed and written by Kristoffer Borgli, the filmmaker behind Dream Scenario. Starring Zendaya as Emma Harwood, a bookstore clerk, and Robert Pattinson as Charlie Thompson, a British museum director, the film follows an engaged couple whose relationship is thrown into chaos just days before their wedding. Produced by Ari Aster's Square Peg banner, it premiered on March 17 at the DGA Theater Complex in Los Angeles before its wide release on April 3.",
        detail:
          "The story centers on Emma and Charlie as they finalize wedding preparations with their closest friends — maid of honor Rachel (Alana Haim) and best man Mike (Mamoudou Athie). During a wine-fueled party game where each person confesses the worst thing they've ever done, Emma reveals a secret so devastating that it threatens to unravel everything. What follows is a descent into couples therapy, pointed arguments, emotional manipulation, and uneasy attempts at reconciliation, all wrapped in Borgli's signature blend of psychological tension and dark humor.",
        reviews:
          "The Drama holds a 77% on Rotten Tomatoes from 232 critics and a 59 on Metacritic, indicating mixed-to-positive reception. Audiences gave it a B on CinemaScore. The Rotten Tomatoes consensus reads: 'Flirting with complex themes, The Drama walks a tonal tightrope with impressive poise thanks to career-highlight performances by Robert Pattinson and Zendaya.' Deadline's Pete Hammond called it 'darkly funny, yet explosively honest' and singled out Pattinson's 'career-best performance.' The Guardian said the film 'delivers on its promise,' and ScreenRant wrote that the movie is 'much more than its twist.' On the negative side, Roger Ebert's review argued Borgli handles Emma's psychological, gendered, and racial complications too flatly, Slate's spoiler review called the central twist 'disastrous,' and Nikki Gemmell in The Australian gave it 1 out of 5, calling the script 'dishonest and repulsive.' Despite the split, box office has been strong — over $43 million worldwide against a $28 million budget.",
      },
    },
    {
      id: "drama_03",
      type: "image",
      col: 0,
      row: 4,
      col_span: 6,
      row_span: 3,
      title: "THE DRAMA — CRITICAL RECEPTION",
      hover_body:
        "77% on Rotten Tomatoes, 59 on Metacritic. Career-highlight performances praised across the board, with $42M+ worldwide gross.",
      url: theDramaImg2,
      source: "ROTTEN TOMATOES / METACRITIC",
      figure_id: "FIG.02",
      tags: ["movie", "reviews", "box-office"],
      importance: "context",
      context: {
        overview:
          "The Drama is a 2026 romantic dark comedy from A24, directed and written by Kristoffer Borgli, the filmmaker behind Dream Scenario. Starring Zendaya as Emma Harwood, a bookstore clerk, and Robert Pattinson as Charlie Thompson, a British museum director, the film follows an engaged couple whose relationship is thrown into chaos just days before their wedding. Produced by Ari Aster's Square Peg banner, it premiered on March 17 at the DGA Theater Complex in Los Angeles before its wide release on April 3.",
        detail:
          "The story centers on Emma and Charlie as they finalize wedding preparations with their closest friends — maid of honor Rachel (Alana Haim) and best man Mike (Mamoudou Athie). During a wine-fueled party game where each person confesses the worst thing they've ever done, Emma reveals a secret so devastating that it threatens to unravel everything. What follows is a descent into couples therapy, pointed arguments, emotional manipulation, and uneasy attempts at reconciliation, all wrapped in Borgli's signature blend of psychological tension and dark humor.",
        reviews:
          "The Drama holds a 77% on Rotten Tomatoes from 232 critics and a 59 on Metacritic, indicating mixed-to-positive reception. Audiences gave it a B on CinemaScore. The Rotten Tomatoes consensus reads: 'Flirting with complex themes, The Drama walks a tonal tightrope with impressive poise thanks to career-highlight performances by Robert Pattinson and Zendaya.' Deadline's Pete Hammond called it 'darkly funny, yet explosively honest' and singled out Pattinson's 'career-best performance.' The Guardian said the film 'delivers on its promise,' and ScreenRant wrote that the movie is 'much more than its twist.' On the negative side, Roger Ebert's review argued Borgli handles Emma's psychological, gendered, and racial complications too flatly, Slate's spoiler review called the central twist 'disastrous,' and Nikki Gemmell in The Australian gave it 1 out of 5, calling the script 'dishonest and repulsive.' Despite the split, box office has been strong — over $43 million worldwide against a $28 million budget.",
      },
    },
  ],
  system_note:
    "The Drama is currently in theatrical release with strong word-of-mouth. It has been A24's biggest opening of 2026 and continues to show impressive holdover numbers.",
};

// ── ARTEMIS II FLIGHT ───────────────────────────────────────────────────
export const artemisFlightBriefing: TopicBriefing = {
  topic: "artemis flight",
  title: "Artemis II Flight",
  timestamp: "2026-04-13T10:00:00Z",
  content_type: "event",
  date: "2026-04-01",
  grid: {
    columns: 6,
    row_height: 120,
  },
  blocks: [
    {
      id: "artemis_02",
      type: "video",
      col: 3,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "ARTEMIS II — MISSION DETAILS",
      hover_body:
        "A 10-day figure-eight trajectory took the crew 252,756 miles from Earth — the farthest humans have ever traveled. Christina Koch became the first woman to fly to the Moon.",
      url: artemisVideo,
      source: "NASA TV",
      figure_id: "VID.01",
      tags: ["space", "mission", "orion", "sls"],
      importance: "secondary",
      context: {
        overview:
          "Artemis II is NASA's first crewed mission to the Moon since the Apollo era, and the first crewed flight of both the Space Launch System (SLS) rocket and the Orion spacecraft. The mission launched on April 1, 2026, from Kennedy Space Center in Florida, carrying four astronauts on a 10-day figure-eight trajectory around the Moon. The crew — Commander Reid Wiseman, Pilot Victor Glover, and Mission Specialists Christina Koch and Canadian astronaut Jeremy Hansen — successfully splashed down in the Pacific Ocean off San Diego on April 10, 2026.",
        detail:
          "During the mission, the Orion spacecraft performed a seven-hour lunar flyby on April 6, passing within approximately 4,600 miles of the Moon's far side. The crew took roughly 10,000 photos during the flyby, documenting impact craters, ancient lava flows, and surface fractures that scientists are now using to study the Moon's geologic evolution. From the far side they witnessed 'Earthset' — Earth appearing to sink behind the lunar horizon, a view not seen by human eyes since Apollo 8 in 1968 — and captured an in-space total solar eclipse in which the Moon completely blocked the Sun for nearly 54 minutes of totality from the crew's perspective. NASA officially beamed these lunar flyby photos back to Earth on April 7 and released them through nasa.gov, CNN, NPR, and Scientific American. The crew set a new record for the greatest distance humans have ever traveled from Earth at 252,756 miles — more than 4,100 miles farther than the Apollo 13 record. They experienced a planned 40-minute communications blackout while behind the Moon and conducted extensive testing of Orion's systems in deep space. Koch became the first woman to travel to the Moon, and Hansen became the first non-American to make the journey. The mission served as a critical precursor to Artemis III, now planned as an Earth-orbit test in mid-2027, with the first lunar landing pushed to Artemis IV in 2028.",
        reviews:
          "Artemis II was widely celebrated as a landmark achievement in space exploration. The successful completion of the 10-day mission validated the SLS and Orion systems for crewed deep-space flight after years of delays, budget overruns, and heat-shield concerns following Artemis I. The Planetary Society called the returned imagery 'the best images from Artemis II,' highlighting the Earthset shots and the crew-captured solar eclipse as instantly iconic additions to the canon of spaceflight photography, and Scientific American published a 12-photo roundup titled 'See NASA's Artemis II mission around the Moon in 12 stunning photos.' NBC News, CNN, and NPR ran extensive picture-show features on the flyby imagery. Sonic booms from the reentry were reported across Southern California during the April 10 splashdown off San Diego. The mission reinvigorated public interest in lunar exploration, though critics continue to scrutinize the program's cost — over $31 billion as of 2025 — and the revised timeline that pushed the first lunar landing further into the future. NASA's cancellation of the Lunar Gateway in March 2026 also shifted the program's long-term architecture toward surface-based infrastructure.",
      },
    },
    {
      id: "artemis_01",
      type: "image",
      col: 0,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "ARTEMIS II — OVERVIEW",
      hover_body:
        "NASA's first crewed lunar mission in over 50 years. Four astronauts launched April 1, 2026, aboard the SLS rocket and Orion spacecraft for a 10-day journey around the Moon.",
      url: artemisImg1,
      source: "NASA",
      figure_id: "FIG.01",
      tags: ["space", "nasa", "artemis", "moon"],
      importance: "primary",
      context: {
        overview:
          "Artemis II is NASA's first crewed mission to the Moon since the Apollo era, and the first crewed flight of both the Space Launch System (SLS) rocket and the Orion spacecraft. The mission launched on April 1, 2026, from Kennedy Space Center in Florida, carrying four astronauts on a 10-day figure-eight trajectory around the Moon. The crew — Commander Reid Wiseman, Pilot Victor Glover, and Mission Specialists Christina Koch and Canadian astronaut Jeremy Hansen — successfully splashed down in the Pacific Ocean off San Diego on April 10, 2026.",
        detail:
          "During the mission, the Orion spacecraft performed a seven-hour lunar flyby on April 6, passing within approximately 4,600 miles of the Moon's far side. The crew took roughly 10,000 photos during the flyby, documenting impact craters, ancient lava flows, and surface fractures that scientists are now using to study the Moon's geologic evolution. From the far side they witnessed 'Earthset' — Earth appearing to sink behind the lunar horizon, a view not seen by human eyes since Apollo 8 in 1968 — and captured an in-space total solar eclipse in which the Moon completely blocked the Sun for nearly 54 minutes of totality from the crew's perspective. NASA officially beamed these lunar flyby photos back to Earth on April 7 and released them through nasa.gov, CNN, NPR, and Scientific American. The crew set a new record for the greatest distance humans have ever traveled from Earth at 252,756 miles — more than 4,100 miles farther than the Apollo 13 record. They experienced a planned 40-minute communications blackout while behind the Moon and conducted extensive testing of Orion's systems in deep space. Koch became the first woman to travel to the Moon, and Hansen became the first non-American to make the journey. The mission served as a critical precursor to Artemis III, now planned as an Earth-orbit test in mid-2027, with the first lunar landing pushed to Artemis IV in 2028.",
        reviews:
          "Artemis II was widely celebrated as a landmark achievement in space exploration. The successful completion of the 10-day mission validated the SLS and Orion systems for crewed deep-space flight after years of delays, budget overruns, and heat-shield concerns following Artemis I. The Planetary Society called the returned imagery 'the best images from Artemis II,' highlighting the Earthset shots and the crew-captured solar eclipse as instantly iconic additions to the canon of spaceflight photography, and Scientific American published a 12-photo roundup titled 'See NASA's Artemis II mission around the Moon in 12 stunning photos.' NBC News, CNN, and NPR ran extensive picture-show features on the flyby imagery. Sonic booms from the reentry were reported across Southern California during the April 10 splashdown off San Diego. The mission reinvigorated public interest in lunar exploration, though critics continue to scrutinize the program's cost — over $31 billion as of 2025 — and the revised timeline that pushed the first lunar landing further into the future. NASA's cancellation of the Lunar Gateway in March 2026 also shifted the program's long-term architecture toward surface-based infrastructure.",
      },
    },
    {
      id: "artemis_03",
      type: "image",
      col: 0,
      row: 4,
      col_span: 6,
      row_span: 3,
      title: "ARTEMIS II — ANALYSIS & IMPACT",
      hover_body:
        "Mission validated SLS/Orion for crewed deep-space flight. Lunar Gateway cancelled; first landing now targeted for Artemis IV in 2028.",
      url: artemisImg2,
      source: "NASA / REUTERS",
      figure_id: "FIG.02",
      tags: ["space", "analysis", "future", "artemis-iii"],
      importance: "context",
      context: {
        overview:
          "Artemis II is NASA's first crewed mission to the Moon since the Apollo era, and the first crewed flight of both the Space Launch System (SLS) rocket and the Orion spacecraft. The mission launched on April 1, 2026, from Kennedy Space Center in Florida, carrying four astronauts on a 10-day figure-eight trajectory around the Moon. The crew — Commander Reid Wiseman, Pilot Victor Glover, and Mission Specialists Christina Koch and Canadian astronaut Jeremy Hansen — successfully splashed down in the Pacific Ocean off San Diego on April 10, 2026.",
        detail:
          "During the mission, the Orion spacecraft performed a seven-hour lunar flyby on April 6, passing within approximately 4,600 miles of the Moon's far side. The crew took roughly 10,000 photos during the flyby, documenting impact craters, ancient lava flows, and surface fractures that scientists are now using to study the Moon's geologic evolution. From the far side they witnessed 'Earthset' — Earth appearing to sink behind the lunar horizon, a view not seen by human eyes since Apollo 8 in 1968 — and captured an in-space total solar eclipse in which the Moon completely blocked the Sun for nearly 54 minutes of totality from the crew's perspective. NASA officially beamed these lunar flyby photos back to Earth on April 7 and released them through nasa.gov, CNN, NPR, and Scientific American. The crew set a new record for the greatest distance humans have ever traveled from Earth at 252,756 miles — more than 4,100 miles farther than the Apollo 13 record. They experienced a planned 40-minute communications blackout while behind the Moon and conducted extensive testing of Orion's systems in deep space. Koch became the first woman to travel to the Moon, and Hansen became the first non-American to make the journey. The mission served as a critical precursor to Artemis III, now planned as an Earth-orbit test in mid-2027, with the first lunar landing pushed to Artemis IV in 2028.",
        reviews:
          "Artemis II was widely celebrated as a landmark achievement in space exploration. The successful completion of the 10-day mission validated the SLS and Orion systems for crewed deep-space flight after years of delays, budget overruns, and heat-shield concerns following Artemis I. The Planetary Society called the returned imagery 'the best images from Artemis II,' highlighting the Earthset shots and the crew-captured solar eclipse as instantly iconic additions to the canon of spaceflight photography, and Scientific American published a 12-photo roundup titled 'See NASA's Artemis II mission around the Moon in 12 stunning photos.' NBC News, CNN, and NPR ran extensive picture-show features on the flyby imagery. Sonic booms from the reentry were reported across Southern California during the April 10 splashdown off San Diego. The mission reinvigorated public interest in lunar exploration, though critics continue to scrutinize the program's cost — over $31 billion as of 2025 — and the revised timeline that pushed the first lunar landing further into the future. NASA's cancellation of the Lunar Gateway in March 2026 also shifted the program's long-term architecture toward surface-based infrastructure.",
      },
    },
  ],
  system_note:
    "Artemis II successfully completed on April 10, 2026. Crew safely recovered. Mission data being analyzed. Artemis III (Earth orbit test) targeted for mid-2027, first lunar landing now Artemis IV in 2028.",
};

// ── POKÉMON CHAMPIONS ───────────────────────────────────────────────────
export const pokemonChampionsBriefing: TopicBriefing = {
  topic: "pokemon champions",
  title: "Pokémon Champions",
  timestamp: "2026-04-13T10:00:00Z",
  content_type: "game",
  date: "2026-04-08",
  grid: {
    columns: 6,
    row_height: 120,
  },
  blocks: [
    {
      id: "pokemon_02",
      type: "video",
      col: 3,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "POKÉMON CHAMPIONS — GAMEPLAY",
      hover_body:
        "Core-series battle mechanics with Mega Evolution via the Omni Ring. Ranked, Casual, and Private battle modes with cross-platform play between Switch and mobile.",
      url: pokemonVideo,
      source: "POKÉMON / YOUTUBE",
      figure_id: "VID.01",
      tags: ["game", "gameplay", "mega-evolution", "vgc"],
      importance: "secondary",
      context: {
        overview:
          "Pokémon Champions is a free-to-start strategy battle game developed by The Pokémon Works (a joint venture between The Pokémon Company and ILCA) and published by Nintendo. Released on April 8, 2026 for Nintendo Switch, with iOS and Android ports planned for later in 2026, it is a competitive-focused spin-off designed to be the definitive home for official Pokémon VGC battles. The game was first announced during a Pokémon Presents livestream on February 27, 2025, and will serve as the official platform for the 2026 Pokémon World Championships in San Francisco.",
        detail:
          "Champions is a turn-based battler using core-series mechanics — types, abilities, moves, and held items — with a streamlined team-building system that makes competitive play more accessible to newcomers. Players can compete in Ranked Battles, Casual Battles, and Private Battles, with cross-platform play between Switch and mobile. The game features Mega Evolution via a new item called the Omni Ring, with support for additional mechanics like Terastallization planned for future updates. It connects with Pokémon HOME, allowing players to bring in Pokémon from past games and Pokémon GO. The launch roster is limited, with new Pokémon and items being added over time through seasonal updates.",
        reviews:
          "Pokémon Champions launched to mixed-to-negative reception, sitting at a 65 on Metacritic and 60 on OpenCritic — among the lowest scores in franchise history. Individual critic scores ranged widely: Game8 gave it 82/100, GameSpot 70/100, and Dexerto 60/100. Critics praised the accessible onboarding for competitive newcomers and the solid core battle mechanics, but criticized the limited roster of under 200 Pokémon, the conspicuous lack of 6v6 single battles in private lobbies (a top complaint on GamesRadar and the ResetEra review thread), paywalled quality-of-life features, a 30fps lock and resolution bugs even on Switch 2, missing popular competitive items, and a general feeling of being an unfinished product at launch. The timing was especially unfavorable given that Pokémon Pokopia — released just weeks earlier — earned an 89 on Metacritic, becoming the highest-rated Pokémon game of all time; GameRant and Nintendo Life both framed the back-to-back launches as '2022 all over again,' while fans on GameFAQs and ResetEra described the shift as 'whiplash,' summarized in the widely quoted line 'going from the perfection of Pokopia to this.'",
      },
    },
    {
      id: "pokemon_01",
      type: "image",
      col: 0,
      row: 0,
      col_span: 3,
      row_span: 4,
      title: "POKÉMON CHAMPIONS — OVERVIEW",
      hover_body:
        "A free-to-start competitive battle game for Nintendo Switch, developed by The Pokémon Works. Released April 8, 2026, with mobile ports coming later in 2026.",
      url: pokemonImg1,
      source: "THE POKÉMON COMPANY",
      figure_id: "FIG.01",
      tags: ["game", "pokemon", "nintendo", "competitive"],
      importance: "primary",
      context: {
        overview:
          "Pokémon Champions is a free-to-start strategy battle game developed by The Pokémon Works (a joint venture between The Pokémon Company and ILCA) and published by Nintendo. Released on April 8, 2026 for Nintendo Switch, with iOS and Android ports planned for later in 2026, it is a competitive-focused spin-off designed to be the definitive home for official Pokémon VGC battles. The game was first announced during a Pokémon Presents livestream on February 27, 2025, and will serve as the official platform for the 2026 Pokémon World Championships in San Francisco.",
        detail:
          "Champions is a turn-based battler using core-series mechanics — types, abilities, moves, and held items — with a streamlined team-building system that makes competitive play more accessible to newcomers. Players can compete in Ranked Battles, Casual Battles, and Private Battles, with cross-platform play between Switch and mobile. The game features Mega Evolution via a new item called the Omni Ring, with support for additional mechanics like Terastallization planned for future updates. It connects with Pokémon HOME, allowing players to bring in Pokémon from past games and Pokémon GO. The launch roster is limited, with new Pokémon and items being added over time through seasonal updates.",
        reviews:
          "Pokémon Champions launched to mixed-to-negative reception, sitting at a 65 on Metacritic and 60 on OpenCritic — among the lowest scores in franchise history. Individual critic scores ranged widely: Game8 gave it 82/100, GameSpot 70/100, and Dexerto 60/100. Critics praised the accessible onboarding for competitive newcomers and the solid core battle mechanics, but criticized the limited roster of under 200 Pokémon, the conspicuous lack of 6v6 single battles in private lobbies (a top complaint on GamesRadar and the ResetEra review thread), paywalled quality-of-life features, a 30fps lock and resolution bugs even on Switch 2, missing popular competitive items, and a general feeling of being an unfinished product at launch. The timing was especially unfavorable given that Pokémon Pokopia — released just weeks earlier — earned an 89 on Metacritic, becoming the highest-rated Pokémon game of all time; GameRant and Nintendo Life both framed the back-to-back launches as '2022 all over again,' while fans on GameFAQs and ResetEra described the shift as 'whiplash,' summarized in the widely quoted line 'going from the perfection of Pokopia to this.'",
      },
    },
    {
      id: "pokemon_03",
      type: "image",
      col: 0,
      row: 4,
      col_span: 6,
      row_span: 3,
      title: "POKÉMON CHAMPIONS — CRITICAL RECEPTION",
      hover_body:
        "64 on Metacritic — among the lowest-rated Pokémon games ever. Praised for accessibility, criticized for limited content, bugs, and monetization.",
      url: pokemonImg2,
      source: "METACRITIC / OPENCRITIC",
      figure_id: "FIG.02",
      tags: ["game", "reviews", "metacritic", "controversy"],
      importance: "context",
      context: {
        overview:
          "Pokémon Champions is a free-to-start strategy battle game developed by The Pokémon Works (a joint venture between The Pokémon Company and ILCA) and published by Nintendo. Released on April 8, 2026 for Nintendo Switch, with iOS and Android ports planned for later in 2026, it is a competitive-focused spin-off designed to be the definitive home for official Pokémon VGC battles. The game was first announced during a Pokémon Presents livestream on February 27, 2025, and will serve as the official platform for the 2026 Pokémon World Championships in San Francisco.",
        detail:
          "Champions is a turn-based battler using core-series mechanics — types, abilities, moves, and held items — with a streamlined team-building system that makes competitive play more accessible to newcomers. Players can compete in Ranked Battles, Casual Battles, and Private Battles, with cross-platform play between Switch and mobile. The game features Mega Evolution via a new item called the Omni Ring, with support for additional mechanics like Terastallization planned for future updates. It connects with Pokémon HOME, allowing players to bring in Pokémon from past games and Pokémon GO. The launch roster is limited, with new Pokémon and items being added over time through seasonal updates.",
        reviews:
          "Pokémon Champions launched to mixed-to-negative reception, sitting at a 65 on Metacritic and 60 on OpenCritic — among the lowest scores in franchise history. Individual critic scores ranged widely: Game8 gave it 82/100, GameSpot 70/100, and Dexerto 60/100. Critics praised the accessible onboarding for competitive newcomers and the solid core battle mechanics, but criticized the limited roster of under 200 Pokémon, the conspicuous lack of 6v6 single battles in private lobbies (a top complaint on GamesRadar and the ResetEra review thread), paywalled quality-of-life features, a 30fps lock and resolution bugs even on Switch 2, missing popular competitive items, and a general feeling of being an unfinished product at launch. The timing was especially unfavorable given that Pokémon Pokopia — released just weeks earlier — earned an 89 on Metacritic, becoming the highest-rated Pokémon game of all time; GameRant and Nintendo Life both framed the back-to-back launches as '2022 all over again,' while fans on GameFAQs and ResetEra described the shift as 'whiplash,' summarized in the widely quoted line 'going from the perfection of Pokopia to this.'",
      },
    },
  ],
  system_note:
    "Pokémon Champions launched April 8, 2026 to a rocky start. Mobile ports delayed. Updates expected to expand the roster and fix technical issues. Will be used at the 2026 Pokémon World Championships in San Francisco.",
};

// ── DEFAULT EXPORT: all briefings ───────────────────────────────────────
export const allBriefings: TopicBriefing[] = [
  theDramaBriefing,
  artemisFlightBriefing,
  pokemonChampionsBriefing,
];

// Keep a default export for backward compatibility
export const sampleBriefing: TopicBriefing = theDramaBriefing;