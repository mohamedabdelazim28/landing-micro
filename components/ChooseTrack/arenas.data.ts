export type Rank =
    | "GOLD III+"
    | "SILVER II+"
    | "ANY"
    | "PLATINUM+"
    | "BRONZE+"
    | "DIAMOND+"
    | "GOLD I+";

export interface ArenaItem {
    id: string;
    title: string;
    iconKey: string;
    rank: Rank;
    winRate: number;
    isActive?: boolean;
}

export const INITIAL_VISIBLE = 6;

export const ARENAS: ArenaItem[] = [
    {
        id: "system-architecture",
        title: "System Architecture",
        iconKey: "architecture",
        rank: "GOLD III+",
        winRate: 64,
        isActive: true,
    },
    {
        id: "offensive-security",
        title: "Offensive Security",
        iconKey: "security",
        rank: "SILVER II+",
        winRate: 42,
    },
    {
        id: "data-algorithms",
        title: "Data Algorithms",
        iconKey: "algorithms",
        rank: "ANY",
        winRate: 71,
    },
    {
        id: "cloud-native-ops",
        title: "Cloud Native Ops",
        iconKey: "cloud",
        rank: "GOLD I+",
        winRate: 55,
    },
    {
        id: "ml-engineering",
        title: "ML Engineering",
        iconKey: "ml",
        rank: "PLATINUM+",
        winRate: 38,
    },
    {
        id: "web-protocols",
        title: "Web Protocols",
        iconKey: "web",
        rank: "BRONZE+",
        winRate: 82,
        isActive: true,
    },
    {
        id: "devops-pipelines",
        title: "DevOps Pipelines",
        iconKey: "devops",
        rank: "GOLD III+",
        winRate: 59,
    },
    {
        id: "blockchain-fundamentals",
        title: "Blockchain Fundamentals",
        iconKey: "blockchain",
        rank: "DIAMOND+",
        winRate: 33,
    },
    {
        id: "api-design",
        title: "API Design",
        iconKey: "api",
        rank: "SILVER II+",
        winRate: 76,
        isActive: true,
    },
];
