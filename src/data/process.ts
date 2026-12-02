import type { Formation } from "../components/3d/formations.ts";

/** The four steps of a project. Each step drives a shape in the 3D scene. */
export const processSteps: { name: string; headline: string; detail: string; output: string; formation: Formation }[] = [
  {
    name: "Understand",
    headline: "First, we look at what you have.",
    detail: "We talk to the people who use your systems and see where time, money, or data gets lost.",
    output: "A short summary of the problem, in plain words",
    formation: "scatter",
  },
  {
    name: "Design",
    headline: "Then we decide how the parts should fit.",
    detail: "We sketch the options, explain the trade-offs, and agree on one before any code is written.",
    output: "A plan with scope, order, and open questions",
    formation: "network",
  },
  {
    name: "Build",
    headline: "We build it in layers and test each one.",
    detail: "You see working software as it grows. Problems show up early, while they are cheap to fix.",
    output: "Working software, with tests",
    formation: "layers",
  },
  {
    name: "Run",
    headline: "Last, we get it running and keep it healthy.",
    detail: "We release it, watch how it behaves, and write down what your team needs to look after it.",
    output: "A live system, with notes your team can use",
    formation: "core",
  },
];
