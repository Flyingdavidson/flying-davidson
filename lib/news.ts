import { isPressPublished } from "@/lib/press/publication";
import { getPressContent } from "@/lib/press/storage";

export type NewsArticle = {
  category: string;
  date: string;
  title: string;
  text: string;
  href: string;
  linkLabel?: string;
};

export const airRaceX2027Announcement: NewsArticle = {
  category: "AIR RACE X",
  date: "4 December 2026",
  title: "Patrick Davidson and Team 77 Chase Third Straight AIR RACE X Title in 2027",
  text: "Team 77 will open its title defence from South Africa before joining the field in the United States for the first two live races in AIR RACE X history.",
  href: "/media/news/air-race-x-2027",
};

const newsArticles: NewsArticle[] = [
  airRaceX2027Announcement,
  {
    category: "The Herald",
    date: "23 November 2026",
    title: "Davidson Brothers Take Second at the PE 3-Hour",
    text: "Patrick and his brother Nick shared the Stu Davidson & Sons Supercup Polo at Aldo Scribante Raceway. The pair led the endurance race before a late penalty dropped them to second. They also took home the Index of Performance award.",
    href: "https://theherald.co.za/sport/more-sport/2026-11-23-snyman-claims-prestigious-woolavington-cup-at-aldo-scribante/",
  },
  {
    category: "SABC News",
    date: "25 September 2026",
    title: "Gqeberha Pilot Davidson Reflects on Title Defence",
    text: "Patrick joins SABC News to reflect on winning a second consecutive AIR RACE X world championship for South Africa.",
    href: "https://www.youtube.com/watch?v=QYvq_6otTro",
    linkLabel: "Watch on YouTube",
  },
  {
    category: "African Pilot",
    date: "22 September 2026",
    title: "Patrick Davidson Wins 2026 AIR RACE X Finale and Retains Championship",
    text: "African Pilot covers Team 77’s season finale and the Emotive-backed Edge 540 V3 that Patrick flew to his second world title.",
    href: "https://africanpilot.africa/patrick-davidson-air-race-x-2026/",
  },
  {
    category: "Pilot’s Post",
    date: "20 September 2026",
    title: "Patrick Davidson – 2026 Air Race X World Champion",
    text: "Willie Bodenstein traces Patrick’s flying career from childhood airsickness and lessons in a Yak-52 to his first international podiums and the title decider against Yoshihide Muroya.",
    href: "https://pilotspost.co.za/PsPpyarn3877",
  },
  {
    category: "PE Express",
    date: "15 September 2026",
    title: "Gqeberha Pilot Davidson Claims Second Air Race X Championship",
    text: "Patrick’s hometown paper reports on the win he brought home to the Eastern Cape and Emotive’s support across both championship seasons.",
    href: "https://novanews.co.za/peexpress/gqeberha-pilot-davidson-claims-second-air-race-x-championship/",
  },
  {
    category: "AIR RACE X",
    date: "14 September 2026",
    title: "Patrick Davidson Wins Race 4 and Retains the AIR RACE X Title",
    text: "Davidson wins the season finale and finishes level with Yoshihide Muroya on 99 points. His two race victories to Muroya's one secure a second consecutive AIR RACE X championship.",
    href: "https://airracex.com/news/news-11/",
  },
  {
    category: "Red Bull South Africa",
    date: "14 September 2026",
    title: "The Man Who Writes in a Language Only He Can Read",
    text: "Red Bull profiles Patrick Davidson's handwritten aerobatic shorthand, the preparation and muscle memory behind every flight, and the instinct that helped him land safely after an engine failure.",
    href: "https://www.redbull.com/za-en/pat-davidson-what-we-know-profile",
  },
  {
    category: "Good Things Guy",
    date: "14 September 2026",
    title: "Patrick Davidson Retains AIR RACE X Title for South Africa",
    text: "Good Things Guy celebrates the Gqeberha pilot's successful title defence, second consecutive AIR RACE X championship and another international sporting achievement for South Africa.",
    href: "https://www.goodthingsguy.com/patrick-davidson-air-race-x-title/",
  },
  {
    category: "AIR RACE X",
    date: "9 September 2026",
    title: "Race 4 Preview: The Championship Decider",
    text: "The final round combines a tight opening chicane with high and low turns. AIR RACE X explains the lines, speed management and precision that will shape the season finale.",
    href: "https://airracex.com/news/news-10/",
  },
  {
    category: "AIR RACE X",
    date: "12 August 2026",
    title: "Race 3 Preview: Speed Meets Precision",
    text: "An 800-metre opening straight leads into a course that balances vertical and horizontal turns. The official guide explores where pilots can gain time and where the limits leave no room for error.",
    href: "https://airracex.com/news/news-08/",
  },
  {
    category: "AIR RACE X",
    date: "20 July 2026",
    title: "Race 2 Results: Muroya Wins, Davidson Takes Second",
    text: "Patrick Davidson beats opening-round winner Aarron Deliu in the semifinal before facing Yoshihide Muroya in the final. Muroya takes the win and the championship lead, with Team 77 on the podium.",
    href: "https://airracex.com/news/news-07/",
  },
  {
    category: "AIR RACE X",
    date: "15 July 2026",
    title: "Race 2 Track Guide: A New Challenge in the Turns",
    text: "The same five markers produce a very different race. Four low turns and one high turn put sustained G loads, energy management and each team's choice of racing line under the spotlight.",
    href: "https://airracex.com/news/news-06/",
  },
  {
    category: "AIR RACE X",
    date: "12 July 2026",
    title: "AIR RACE X Previews Race 2 Championship Battle",
    text: "Patrick Davidson and Team 77 head into Race 2 sitting fourth in the championship as AIR RACE X releases its official preview ahead of the next round.",
    href: "/media/news/air-race-x-race-2-preview",
  },
  {
    category: "AIR RACE X",
    date: "29 June 2026",
    title: "Deliu Claims His First Win in the 2026 Opener",
    text: "Aarron Deliu opens the season with victory ahead of Martin Šonka and Yoshihide Muroya. Patrick Davidson finishes fourth as the four-round championship gets under way.",
    href: "https://airracex.com/news/news-05/",
  },
  {
    category: "AIR RACE X",
    date: "17 June 2026",
    title: "Race 1 Track Guide: Inside the Season Opener",
    text: "Fifteen gates and five reversal turns set the first test of 2026. AIR RACE X breaks down the course, its demanding vertical turns and the penalties that can change a result.",
    href: "https://airracex.com/news/news-04/",
  },
  {
    category: "AIR RACE X",
    date: "17 June 2026",
    title: "AIR RACE X Announces 2026 Championship Schedule",
    text: "AIR RACE X officially unveils the 2026 season, confirming four championship races and a new broadcast schedule.",
    href: "/media/news/air-race-x-2026-schedule",
  },
  {
    category: "Sponsor",
    date: "April 2026",
    title: "Emotive Backs World Champion Patrick Davidson",
    text: "Emotive becomes Team 77's principal partner as Patrick Davidson begins his defence of the 2026 AIR RACE X Championship.",
    href: "/media/news/emotive-backs-patrick-davidson",
  },
  {
    category: "AIR RACE X",
    date: "18 March 2026",
    title: "Melissa Burns Joins the 2026 Grid",
    text: "American pilot Melissa Burns joins Canada's Michael Tryggvason among the new challengers. A training camp at Fukushima Sky Park prepares the rookies for the demands of AIR RACE X.",
    href: "https://airracex.com/news/news-01/",
  },
  {
    category: "AIR RACE X",
    date: "18 February 2026",
    title: "AIR RACE X Reveals Its Plans for the 2026 Field",
    text: "The series announces its initial pilot lineup and a four-round championship, bringing experienced race winners and emerging competitors together for another season of racing from locations around the world.",
    href: "https://airracex.com/news/news-02/",
  },
  {
    category: "AIR RACE X",
    date: "6 September 2025",
    title: "2025 Finale: Official Results and Season Standings",
    text: "Explore the qualifying classification, final race results and championship standings from the Osaka Umekita round, with links to the official qualifying and finals broadcasts.",
    href: "https://airracex.com/news/news-03/",
  },
];

export async function getVisibleNewsArticles() {
  if (!isPressPublished()) return newsArticles;

  const { news } = await getPressContent();
  return [...newsArticles, news].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
