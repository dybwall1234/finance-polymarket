import { Search, Menu, Bookmark, Repeat, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// 预测市场数据接口
interface MarketOption {
  label: string;
  percentage: number;
}

interface Market {
  id: number;
  title: string;
  image: string;
  options: MarketOption[];
  volume: string;
  hasRepeat?: boolean;
  featured?: boolean;
  featuredChance?: number;
}

// 模拟预测市场数据
const markets: Market[] = [
  {
    id: 1,
    title: "When will the Government shutdown end?",
    image: "https://ext.same-assets.com/3589063499/3562758807.jpeg",
    options: [
      { label: "October 31-November 3", percentage: 12 },
      { label: "November 4-7", percentage: 15 },
    ],
    volume: "$2m Vol.",
    hasRepeat: true,
  },
  {
    id: 2,
    title: "New York City Mayoral Election",
    image: "https://ext.same-assets.com/3589063499/3419755218.png",
    options: [
      { label: "Zohran Mamdani", percentage: 93 },
      { label: "Andrew Cuomo", percentage: 6 },
    ],
    volume: "$276m Vol.",
  },
  {
    id: 3,
    title: "US x Venezuela military engagement by...?",
    image: "https://ext.same-assets.com/3589063499/893555343.jpeg",
    options: [
      { label: "October 24", percentage: 3 },
      { label: "October 31", percentage: 23 },
    ],
    volume: "$6m Vol.",
  },
  {
    id: 4,
    title: "World Series Champion 2025",
    image: "https://ext.same-assets.com/3589063499/2981517032.png",
    options: [
      { label: "Los Angeles Dodgers", percentage: 70 },
      { label: "Toronto Blue Jays", percentage: 30 },
    ],
    volume: "$72m Vol.",
  },
  {
    id: 5,
    title: "Fed decision in October?",
    image: "https://ext.same-assets.com/3589063499/3167764726.jpeg",
    options: [
      { label: "50+ bps decrease", percentage: 1 },
      { label: "25 bps decrease", percentage: 97 },
    ],
    volume: "$118m Vol.",
    hasRepeat: true,
  },
  {
    id: 6,
    title: "Ireland Presidential Election",
    image: "https://ext.same-assets.com/3589063499/829176081.jpeg",
    options: [
      { label: "Catherine Connolly", percentage: 98 },
      { label: "Heather Humphreys", percentage: 1 },
    ],
    volume: "$135m Vol.",
    hasRepeat: true,
  },
  {
    id: 7,
    title: "Who will Trump pardon in 2025?",
    image: "https://ext.same-assets.com/3589063499/4244795997.jpeg",
    options: [
      { label: "Sam Bankman-Fried", percentage: 9 },
      { label: "Eric Adams", percentage: 8 },
    ],
    volume: "$7m Vol.",
  },
  {
    id: 8,
    title: "Will the Government shutdown end by...?",
    image: "https://ext.same-assets.com/3589063499/3676988876.jpeg",
    options: [
      { label: "October 31", percentage: 7 },
      { label: "November 15", percentage: 56 },
    ],
    volume: "$394k Vol.",
  },
  {
    id: 9,
    title: "Who will win the Synthetix trading competition?",
    image: "https://ext.same-assets.com/3589063499/1477651169.jpeg",
    options: [
      { label: "只无敌 Web3Feng", percentage: 39 },
      { label: "Keyboard Monkey", percentage: 8 },
    ],
    volume: "$105k Vol.",
  },
  {
    id: 10,
    title: "Maduro out in 2025?",
    image: "https://ext.same-assets.com/3589063499/1371250666.jpeg",
    options: [],
    volume: "$4m Vol.",
    featured: true,
    featuredChance: 23,
  },
  {
    id: 11,
    title: "Will Trump meet with Putin again by...?",
    image: "https://ext.same-assets.com/3589063499/455614834.jpeg",
    options: [
      { label: "October 31", percentage: 1 },
      { label: "November 30", percentage: 18 },
    ],
    volume: "$4m Vol.",
  },
  {
    id: 12,
    title: "Bitcoin above ___ on October 24?",
    image: "https://ext.same-assets.com/3589063499/112333037.png",
    options: [
      { label: "96,000", percentage: 100 },
      { label: "98,000", percentage: 100 },
    ],
    volume: "$1m Vol.",
  },
  {
    id: 13,
    title: "Russia x Ukraine ceasefire in 2025?",
    image: "https://ext.same-assets.com/3589063499/185650540.jpeg",
    options: [],
    volume: "$24m Vol.",
    featured: true,
    featuredChance: 14,
  },
  {
    id: 14,
    title: "Will Trump meet with Xi Jinping by October 31?",
    image: "https://ext.same-assets.com/3589063499/3260764818.jpeg",
    options: [],
    volume: "$4m Vol.",
    featured: true,
    featuredChance: 94,
  },
  {
    id: 15,
    title: "Over $10M committed to the ZKLSOL raise on...",
    image: "https://ext.same-assets.com/3589063499/1202019602.png",
    options: [],
    volume: "$427k Vol.",
    featured: true,
    featuredChance: 100,
  },
];

const categories = [
  "All",
  "Trump",
  "Gov Shutdown",
  "Venezuela",
  "Global Elections",
  "NYC Mayor",
  "Gaza",
];

const navItems = [
  "Trending",
  "Breaking",
  "New",
  "Politics",
  "Sports",
  "Finance",
  "Crypto",
  "Geopolitics",
  "Earnings",
  "Tech",
  "Culture",
  "World",
  "Economy",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-white rounded transform rotate-45" />
                </div>
                <span className="font-bold text-xl">Polymarket</span>
              </div>
              <img
                src="https://ext.same-assets.com/3589063499/3402516652.svg"
                alt="US Flag"
                className="w-6 h-4"
              />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search polymarket"
                  className="pl-10 bg-card border-border"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">
                  /
                </span>
              </div>
            </div>

            {/* Right Side Buttons */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-primary">
                ⓘ How it works
              </Button>
              <Button variant="ghost" size="sm">
                Log In
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Sign Up
              </Button>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Secondary Navigation */}
      <div className="border-b border-border sticky top-16 bg-background z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6 h-12 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-1 text-sm font-medium whitespace-nowrap">
              <span className="text-xs">📈</span>
              <span>Trending</span>
            </div>
            {navItems.slice(1).map((item) => (
              <button
                key={item}
                className="text-sm text-muted-foreground hover:text-foreground whitespace-nowrap transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="border-b border-border bg-background sticky top-28 z-30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search"
                className="pl-10 bg-card border-border h-9"
              />
            </div>
            <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "ghost"}
                  size="sm"
                  className={
                    category === "All"
                      ? "bg-primary hover:bg-primary/90 whitespace-nowrap"
                      : "text-muted-foreground hover:text-foreground whitespace-nowrap"
                  }
                >
                  {category}
                </Button>
              ))}
              <Button variant="ghost" size="icon" className="shrink-0">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
              </Button>
              <Button variant="ghost" size="icon">
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Market Grid */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {markets.map((market) => (
            <div
              key={market.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-colors cursor-pointer"
            >
              {/* Market Image */}
              <div className="relative h-16 flex items-center p-4 gap-3">
                <img
                  src={market.image}
                  alt={market.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <h3 className="text-sm font-medium line-clamp-2 flex-1">
                  {market.title}
                </h3>
              </div>

              {/* Featured Market with Big Percentage */}
              {market.featured ? (
                <div className="p-4 pt-0 flex flex-col items-center justify-center py-8">
                  <div className="relative w-32 h-32 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted opacity-20"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeDasharray={`${(market.featuredChance || 0) * 3.77} 377`}
                        className={
                          (market.featuredChance || 0) >= 50
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold">
                        {market.featuredChance}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        chance
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full">
                    <Button className="flex-1 bg-green-600/20 text-green-500 hover:bg-green-600/30">
                      Yes
                    </Button>
                    <Button className="flex-1 bg-red-600/20 text-red-500 hover:bg-red-600/30">
                      No
                    </Button>
                  </div>
                </div>
              ) : (
                /* Options */
                <div className="p-4 pt-0 space-y-3">
                  {market.options.map((option, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-muted-foreground">
                        {option.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">
                          {option.percentage}%
                        </span>
                        <Button
                          size="sm"
                          className="bg-green-600/20 text-green-500 hover:bg-green-600/30 h-6 px-2 text-xs"
                        >
                          Yes
                        </Button>
                        <Button
                          size="sm"
                          className="bg-red-600/20 text-red-500 hover:bg-red-600/30 h-6 px-2 text-xs"
                        >
                          No
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer */}
              <div className="px-4 pb-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{market.volume}</span>
                <div className="flex items-center gap-2">
                  {market.hasRepeat && (
                    <Repeat className="w-4 h-4 text-muted-foreground" />
                  )}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <Bookmark className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Adventure One QSS Inc. © 2025</span>
              <span>•</span>
              <a href="#" className="hover:text-foreground">
                Privacy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-foreground">
                Terms of Use
              </a>
              <span>•</span>
              <a href="#" className="hover:text-foreground">
                Learn
              </a>
              <span>•</span>
              <a href="#" className="hover:text-foreground">
                Careers
              </a>
              <span>•</span>
              <a href="#" className="hover:text-foreground">
                Press
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-foreground">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
              <a href="#" className="hover:text-foreground">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="#" className="hover:text-foreground">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="hover:text-foreground">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
              <a href="#" className="hover:text-foreground">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
