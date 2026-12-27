# AFTERTHOUGHTS.

`02 / EVALUATION & BENCHMARKS` · `7 MIN READ · AFTERTHOUGHTS · CHAPTER 02`

# Are We Measuring AI Progress All Wrong?

*When every new model clears 90% on the leaderboard yet still breaks on Tuesday afternoon's real task, the problem may not be the model — it may be the ruler.*

---

## 01. The 90% paradox

Every few weeks, another model launch arrives with the same familiar bar chart. A taller coloured bar edges past last month's leader by 1.4 percentage points on a prestigious reasoning benchmark, another ticks past 90% on graduate-level science questions, and social media briefly declares that a new frontier has been crossed.

Then you wire the model into a real application on a Tuesday afternoon. You hand it a messy repository, an ambiguous schema, or a five-step workflow with edge cases — and it quietly invents a flag that does not exist, loops on a broken tool call, or passes a synthetic test while breaking production behaviour.

> **We are getting extraordinarily good at building models that pass static exams, while remaining surprisingly bad at measuring whether those models are reliable in the messy environments where work actually happens.**

## 02. Goodhart's Law meets web-scale training

In 1975, economist Charles Goodhart observed that when a measure becomes a target, it ceases to be a good measure. Modern machine learning has turned Goodhart's Law into an industrial pipeline:

- **Benchmark saturation:** Static datasets like MMLU cluster near the ceiling, where small score gaps often reflect label noise rather than reasoning gains.
- **Data contamination:** Web-scale training mixes leak questions and near-duplicates into training data, making recall look identical to derivation.
- **Narrow prompt overfitting:** Post-training tunes models for clean exam formats while leaving real-world refusal calibration and error recovery fragile.

## 03. Single-turn accuracy hides multi-step fragility

In multi-step agentic workflows, reliability compounds as `P(success) = p^k`. A 90% single-turn model succeeds only `0.90^7 = 47.8%` of the time across a 7-step dependent workflow. Raising single-step reliability from 90% to 98% nearly doubles end-to-end success to `86.8%`.

## 04. What practical AI evaluation should measure instead

1. **Task-specific private eval sets** pulled from real failure logs.
2. **Calibration and abstention** when evidence is missing.
3. **Cost, p95 latency, and variance** across repeated runs.
4. **Error severity**, not just unweighted accuracy.

## 05. Better rulers build better systems

If your benchmark never catches the failure that actually wakes you up in production, you are grading the wrong exam.

*What is one failure mode in your own AI or ML projects that public benchmarks completely missed?*
