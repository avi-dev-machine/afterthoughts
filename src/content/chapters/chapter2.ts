import { ChapterDocument } from "@/types/chapter";

export const chapter2: ChapterDocument = {
  chapterNumber: 2,
  chapterCode: "02",
  slug: "chapter2",
  routePath: "/afterthoughts/chapter2",
  category: "EVALUATION & BENCHMARKS",
  title: "Are We Measuring AI Progress All Wrong?",
  subtitle:
    "When every new model clears 90% on the leaderboard yet still breaks on Tuesday afternoon's real task, the problem may not be the model — it may be the ruler.",
  editorialSummary:
    "Public AI benchmarks were designed to track scientific capability, yet they have become marketing scoreboards. From Goodhart's Law and benchmark contamination to compounding errors in multi-step agents, this chapter examines why high leaderboard scores rarely translate into real-world reliability — and what practical evaluation should measure instead.",
  publishedAt: "December 2026",
  readingTime: "7 MIN READ",
  wordCount: 1650,
  status: "published",
  coverCaption:
    "FIG. 00 — A single leaderboard percentage hides variance, contamination, latency, and how small errors compound across multi-step workflows.",
  blocks: [
    {
      type: "heading",
      number: "01",
      id: "the-leaderboard-illusion",
      text: "The 90% paradox.",
      subtitle: "Why models that ace graduate exams still stumble on ordinary engineering work.",
    },
    {
      type: "paragraph",
      dropcap: true,
      text: "Every few weeks, another model launch arrives with the same familiar bar chart. A taller coloured bar edges past last month's leader by 1.4 percentage points on a prestigious reasoning benchmark, another ticks past 90% on graduate-level science questions, and social media briefly declares that a new frontier has been crossed.",
    },
    {
      type: "paragraph",
      text: "Then you wire the model into a real application on a Tuesday afternoon. You hand it a messy repository, an ambiguous schema, or a five-step workflow with edge cases — and it quietly invents a flag that does not exist, loops on a broken tool call, or passes a synthetic test while breaking production behaviour.",
    },
    {
      type: "highlight",
      label: "THE CORE TENSION",
      text: "We are getting extraordinarily good at building models that pass static exams, while remaining surprisingly bad at measuring whether those models are reliable in the messy environments where work actually happens.",
    },
    {
      type: "paragraph",
      text: "This gap is not a minor inconvenience. Benchmarks shape what labs train for, what startups deploy, and what engineers trust. When the ruler is warped, the entire field optimises in the wrong direction.",
    },

    {
      type: "heading",
      number: "02",
      id: "goodharts-law-and-contamination",
      text: "Goodhart's Law meets web-scale training.",
      subtitle: "What happens when the test set becomes part of the study guide.",
    },
    {
      type: "paragraph",
      text: "In 1975, economist Charles Goodhart observed that when a measure becomes a target, it ceases to be a good measure [1]. Modern machine learning has turned Goodhart's Law into an industrial pipeline. The moment a public benchmark becomes the headline metric for funding, press releases, or model comparisons, every incentive shifts toward climbing that specific number.",
    },
    {
      type: "list",
      intro: "Three quiet failure modes erode almost every public leaderboard within months of release:",
      items: [
        {
          title: "Benchmark saturation",
          body: "Static datasets like MMLU [2] were built to stretch models of an earlier era. Once frontier models cluster near the ceiling, remaining differences often reflect label noise or formatting quirks rather than genuine reasoning gains.",
        },
        {
          title: "Data contamination",
          body: "When training corpora sweep the public internet, questions, answers, and near-duplicate paraphrases inevitably leak into pretraining or post-training mixes [3]. A model that recalls a solution looks indistinguishable on a scoreboard from one that derived it.",
        },
        {
          title: "Narrow prompt overfitting",
          body: "Post-training recipes can tune a model to emit clean multiple-choice answers or competition-style proofs while leaving everyday instruction following, refusal calibration, and long-horizon recovery largely untouched.",
        },
      ],
    },
    {
      type: "pullquote",
      quote: "A benchmark score tells you how a model performs on a frozen snapshot of yesterday's questions. It rarely tells you how it fails on tomorrow's edge cases.",
    },

    {
      type: "heading",
      number: "03",
      id: "compounding-errors-in-practice",
      text: "Single-turn accuracy hides multi-step fragility.",
      subtitle: "Why 90% per step is not 90% in an agentic workflow.",
    },
    {
      type: "paragraph",
      text: "Most headline benchmarks evaluate a model in isolation: one clean prompt, one graded answer. Real systems — coding assistants, RAG pipelines, document extractors, and autonomous agents — chain many decisions together. Even when each individual step looks impressive on paper, reliability decays exponentially with workflow length.",
    },
    {
      type: "math",
      label: "RELIABILITY COMPOUNDING",
      title: "Why a 90% step accuracy still fails half the time",
      formulaDisplay: "P(workflow success) = p^k",
      variables: [
        { symbol: "p", meaning: "Probability that a single model step succeeds without an unrecovered error" },
        { symbol: "k", meaning: "Number of sequential dependent steps in the task" },
      ],
      walkthrough: [
        "At p = 0.90 over a single turn (k = 1), the model succeeds 90% of the time — a strong leaderboard score.",
        "Over a 7-step coding or tool-calling workflow (k = 7), 0.90^7 drops to 0.478 — fewer than half of runs complete cleanly without intervention.",
        "Raising single-step accuracy from 90% to 98% looks like a modest 8-point leaderboard gain, yet 0.98^7 jumps to 0.868 — nearly doubling end-to-end reliability.",
      ],
      conclusion:
        "In production systems, eliminating the last 5–10% of silent failure modes matters far more than adding another headline benchmark.",
      isHypothetical: true,
    },
    {
      type: "paragraph",
      text: "This is also why realistic, execution-based benchmarks such as SWE-bench [4] and generalisation tests like ARC [5] changed the conversation. They force models to interact with real codebases, run real tests, or solve novel abstractions that cannot be answered by pattern-matching a memorised paragraph.",
    },

    {
      type: "heading",
      number: "04",
      id: "what-we-should-measure-instead",
      text: "Four things practical AI evaluation should actually measure.",
      subtitle: "Moving from public leaderboards to engineering-grade evals.",
    },
    {
      type: "paragraph",
      text: "If you are building an ML system or hiring engineers to ship one, public leaderboards are only a coarse filter to shortlist candidate models. The real evaluation begins on your own data and constraints.",
    },
    {
      type: "list",
      ordered: true,
      intro: "A useful engineering evaluation suite tracks four dimensions that leaderboards routinely omit:",
      items: [
        {
          title: "Task-specific private eval sets",
          body: "Fifty real examples pulled from your own failure logs beat five thousand generic multiple-choice questions every time. Keep them out of public repos and rotate them as your product evolves.",
        },
        {
          title: "Calibration and abstention",
          body: "A model that says 'I do not have enough evidence' when a retrieval step fails is vastly more valuable than a model that guesses with confident prose.",
        },
        {
          title: "Cost, latency, and variance",
          body: "Report p95 latency, memory footprint, token cost per successful task, and variance across repeated runs — not just the best-of-N pass rate.",
        },
        {
          title: "Error severity, not just error rate",
          body: "A formatting glitch and a fabricated factual claim both count as one error in an unweighted accuracy score, yet only one destroys user trust.",
        },
      ],
    },

    {
      type: "heading",
      number: "05",
      id: "measuring-what-matters",
      text: "Better rulers build better systems.",
      subtitle: "Treating evaluation as a first-class engineering discipline.",
    },
    {
      type: "paragraph",
      text: "In Chapter 01, we argued that AI works best as a calculator for thought rather than a replacement for judgement. Evaluation is where that judgement becomes concrete. Writing a sharp eval forces you to define what 'good' actually means before you ask a model to optimise for it.",
    },
    {
      type: "paragraph",
      text: "The next leap in applied AI will not come solely from bigger checkpoints climbing saturated leaderboards. It will come from engineers who treat evaluation with the same rigour as testing, observability, and systems design — measuring reliability under real constraints rather than celebrating 90% on yesterday's exam.",
    },
  ],
  closingReflection: {
    quote: "If your benchmark never catches the failure that actually wakes you up in production, you are grading the wrong exam.",
    finalQuestion:
      "What is one failure mode in your own AI or ML projects that public benchmarks completely missed?",
  },
  authorNote:
    "Chapter 02 of AFTERTHOUGHTS. Written from Kolkata while building and testing small local ML systems and evaluation gates.",
  hashtags: ["#MachineLearning", "#AIEvaluation"],
  references: [
    {
      id: 1,
      authors: "Goodhart, C. A. E.",
      year: "1975",
      title: "Problems of Monetary Management: The UK Experience",
      publication: "Papers in Monetary Economics, Reserve Bank of Australia",
      url: "https://en.wikipedia.org/wiki/Goodhart%27s_law",
    },
    {
      id: 2,
      authors: "Hendrycks, D., Burns, C., Basart, S., Zou, A., Mazeika, M., Song, D., & Steinhardt, J.",
      year: "2021",
      title: "Measuring Massive Multitask Language Understanding (MMLU)",
      publication: "ICLR 2021 (arXiv:2009.03300)",
      url: "https://arxiv.org/abs/2009.03300",
    },
    {
      id: 3,
      authors: "Sainz, O., Campos, J. A., García-Ferrero, I., Etxaniz, J., de Lacalle, O. L., & Agirre, E.",
      year: "2023",
      title: "NLP Evaluation in Trouble: On the Need to Measure LLM Data Contamination for Each Benchmark",
      publication: "Findings of EMNLP 2023 (arXiv:2310.18018)",
      url: "https://arxiv.org/abs/2310.18018",
    },
    {
      id: 4,
      authors: "Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O., & Narasimhan, K.",
      year: "2024",
      title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
      publication: "ICLR 2024 (arXiv:2310.06770)",
      url: "https://arxiv.org/abs/2310.06770",
    },
    {
      id: 5,
      authors: "Chollet, F.",
      year: "2019",
      title: "On the Measure of Intelligence",
      publication: "arXiv preprint arXiv:1911.01547",
      url: "https://arxiv.org/abs/1911.01547",
    },
  ],
};
