import { AppState, Category, Item, YearGoal } from "@/models/types";
import { todayIso } from "@/utils/date";

export const SCHEMA_VERSION = 2;

function mkItem(id: string, name: string, kind: Item["kind"], weight = 10, penalty = 12): Item {
  return {
    id,
    name,
    kind,
    active: true,
    weight,
    penalty,
    trackProgress: false,
    trackDuration: false,
    trackCount: false,
    milestones: [
      { days: 7, title: "Giga Chad I" },
      { days: 21, title: "Giga Chad II" },
      { days: 45, title: "Giga Chad III" },
      { days: 90, title: "Final Form" }
    ]
  };
}

export const seedCategories: Category[] = [
  {
    id: "training",
    name: "Training",
    color: "#22c55e",
    subcategories: [
      {
        id: "weightlifting",
        name: "Weightlifting",
        items: [
          { ...mkItem("bench-pr", "Bench Press PR", "positive"), trackCount: true },
          { ...mkItem("split-session", "Split Session Completed", "positive"), trackDuration: true }
        ]
      },
      {
        id: "soccer",
        name: "Soccer",
        items: [
          { ...mkItem("right-foot-drill", "Right Foot Drill", "positive"), trackDuration: true },
          { ...mkItem("soccer-session", "Soccer Session", "positive"), trackDuration: true }
        ]
      },
      {
        id: "swimming",
        name: "Swimming",
        items: [{ ...mkItem("swim-session", "Swimming Session", "positive"), trackDuration: true }]
      },
      {
        id: "running-conditioning",
        name: "Running/Conditioning",
        items: [{ ...mkItem("stamina-minutes", "Stamina Minutes", "positive"), trackDuration: true }]
      }
    ]
  },
  {
    id: "deep-work",
    name: "Deep Work",
    color: "#38bdf8",
    subcategories: [
      {
        id: "job-output",
        name: "Job Output",
        items: [{ ...mkItem("ship-output", "Ship Work Output", "positive"), trackDuration: true }]
      },
      {
        id: "projects-portfolio",
        name: "Projects/Portfolio",
        items: [{ ...mkItem("project-progress", "Project Progress", "positive"), trackProgress: true }]
      },
      {
        id: "learning-courses",
        name: "Learning/Courses",
        items: [{ ...mkItem("course-progress", "Course Progress", "positive"), trackProgress: true }]
      },
      {
        id: "diploma-roadmap",
        name: "Diploma Roadmap",
        items: [{ ...mkItem("study-block", "Study Block", "positive"), trackDuration: true }]
      }
    ]
  },
  {
    id: "business",
    name: "Business",
    color: "#a78bfa",
    subcategories: [
      {
        id: "company-setup",
        name: "Company Setup",
        items: [{ ...mkItem("company-task", "Company Setup Task", "positive") }]
      },
      {
        id: "marketing",
        name: "Marketing",
        items: [{ ...mkItem("marketing-task", "Marketing Task", "positive"), trackCount: true }]
      },
      {
        id: "sales-clients",
        name: "Sales/Clients",
        items: [{ ...mkItem("outreach-10", "Outreach 10 Messages", "positive"), trackCount: true }]
      },
      {
        id: "website-brand",
        name: "Website/Brand",
        items: [{ ...mkItem("website-iteration", "Website Iteration", "positive") }]
      }
    ]
  },
  {
    id: "family",
    name: "Family",
    color: "#f59e0b",
    subcategories: [
      {
        id: "son-time",
        name: "Son Time",
        items: [{ ...mkItem("time-with-son", "Time with Son", "positive"), trackDuration: true }]
      },
      {
        id: "son-needs",
        name: "Son Needs",
        items: [{ ...mkItem("son-needs-task", "Son Needs Task", "positive") }]
      },
      {
        id: "co-parenting",
        name: "Co-parenting",
        items: [{ ...mkItem("co-parenting-task", "Co-parenting Task", "positive") }]
      }
    ]
  },
  {
    id: "environment",
    name: "Environment",
    color: "#e879f9",
    subcategories: [
      {
        id: "room-house",
        name: "Room/House",
        items: [{ ...mkItem("tidy-room", "Tidy Room/House", "positive") }]
      },
      {
        id: "car-polo",
        name: "Car - Polo",
        items: [{ ...mkItem("polo-service", "Polo Service Task", "positive") }]
      },
      {
        id: "personal-upkeep",
        name: "Personal Upkeep",
        items: [{ ...mkItem("upkeep-task", "Personal Upkeep", "positive") }]
      },
      {
        id: "dream-car-build",
        name: "Dream Car Build",
        items: [{ ...mkItem("dream-car-step", "Dream Car Build Step", "positive"), trackProgress: true }]
      }
    ]
  },
  {
    id: "substances-vices",
    name: "Substances & Vices",
    color: "#fb7185",
    subcategories: [
      {
        id: "substances",
        name: "Substances",
        items: [
          mkItem("no-weed", "No Weed", "vice"),
          mkItem("no-ketamine", "No Ketamine", "vice"),
          mkItem("no-cigarettes", "No Cigarettes", "vice"),
          mkItem("no-alcohol", "No Alcohol", "vice")
        ]
      },
      {
        id: "porn-fapping",
        name: "Porn/Fapping",
        items: [mkItem("no-porn", "No Porn/Fapping", "vice", 15, 20)]
      },
      {
        id: "doomscrolling",
        name: "Doomscrolling",
        items: [mkItem("no-doomscrolling", "No Doomscrolling", "vice")]
      }
    ]
  },
  {
    id: "wake-up",
    name: "Wake Up",
    color: "#2dd4bf",
    subcategories: [
      {
        id: "sleep-pattern",
        name: "Sleep Pattern Tracking",
        items: [
          { ...mkItem("wake-before-7", "Wake up before 7:00", "positive"), trackDuration: true },
          { ...mkItem("sleep-hours", "Sleep Quality / Hours", "positive"), trackProgress: true }
        ]
      }
    ]
  }
];

export const seedYearGoals: YearGoal[] = [
  {
    id: "soccer-year",
    title: "Soccer Year Goals",
    categoryId: "training",
    progress: 0,
    checklist: ["Right foot daily drill", "Stamina 90-minute pacing"],
    checked: []
  },
  {
    id: "weightlifting-year",
    title: "Weightlifting Year Goals",
    categoryId: "training",
    progress: 0,
    checklist: ["Bench/Squat/Deadlift PRs", "Follow split schedule"],
    checked: []
  },
  {
    id: "car-goals",
    title: "Polo + Dream Car Build",
    categoryId: "environment",
    progress: 0,
    checklist: ["Service essentials", "Interior/sound/lights", "Dream build phases"],
    checked: []
  },
  {
    id: "business-goals",
    title: "Business Goals",
    categoryId: "business",
    progress: 0,
    checklist: ["Company registered", "IG/FB live", "Website complete", "Client pipeline growth"],
    checked: []
  },
  {
    id: "education-roadmap",
    title: "Education Roadmap",
    categoryId: "deep-work",
    progress: 0,
    checklist: ["Diploma", "Advanced Diploma", "Honors", "Masters", "PhD"],
    checked: []
  },
  {
    id: "family-goals",
    title: "Family Goals",
    categoryId: "family",
    progress: 0,
    checklist: ["Daily son time minutes", "Needs checklist", "Visits/tasks by due date"],
    checked: []
  }
];

function gatherDefaultActiveItems(categories: Category[]): string[] {
  return categories
    .flatMap((category) => category.subcategories)
    .flatMap((subcategory) => subcategory.items)
    .filter((item) => item.active)
    .map((item) => item.id);
}

export function createInitialState(): AppState {
  return {
    schemaVersion: SCHEMA_VERSION,
    theme: "dark",
    categories: seedCategories,
    challenge: {
      length: 90,
      startDate: todayIso(),
      allowEditsAfterComplete: false,
      activeItemIds: gatherDefaultActiveItems(seedCategories)
    },
    yearGoals: seedYearGoals,
    dailyLogs: {},
    sessions: []
  };
}
