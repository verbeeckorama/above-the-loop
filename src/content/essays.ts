export type Essay = {
  slug: string
  number: number
  title: string
  subtitle: string
  date: string
  dateIso: string
  tag: string
  body: string
}

/**
 * Add a new essay by appending an entry here.
 * The site rebuilds the home list and essay page from this file.
 *
 * slug: URL path, lowercase with hyphens
 * date: display date, e.g. "December 2026"
 * dateIso: machine date, e.g. "2026-12-01"
 * body: Markdown using paragraphs, ### headings, lists, **bold**, and *italic*
 */
export const essays: Essay[] = [
  {
    slug: 'above-the-loop',
    number: 1,
    title: 'Above the Loop',
    subtitle: 'Why the real work of AI begins when you stop treating it as a tool.',
    date: 'December 2026',
    dateIso: '2026-12-01',
    tag: 'Founding Essay',
    body: `For the past two years, "human in the loop" has been the most reassuring phrase in the boardroom. It calmed risk committees, protected quality, and gave organisations a safe way to experiment while AI systems were still unpredictable.

That phase is already ending. Keeping a person inside every individual task is not a long-term operating model; it is training wheels. When skilled people spend their day prompting, checking, and copy-pasting AI outputs, individual tasks get slightly faster while the organisation's underlying capacity barely moves.

We are currently in the loop, but soon we will all be above the loop.

That shift applies to leadership — and to every individual. Whether you run a company or own a front-line role, the real question over the next five years is not which tools you adopt, but how your work is structured, governed, and led once routine execution no longer requires constant human hands.

### From In the Loop to Above the Loop

To see what is changing, it helps to distinguish three stages of working with AI:

- **In the loop:** People do the work, using AI as a personal assistant to draft text, summarise meetings, write code, or prepare analyses. Productivity gains are real, yet individual, uneven, and hard to see at the level of the business.
- **On the loop:** AI systems execute bounded workflows while humans sit beside them to review, approve, and catch mistakes. Output rises, but human attention becomes the bottleneck. Queues grow, reviews turn into rubber-stamping, and people spend their time babysitting software instead of exercising judgement.
- **Above the loop:** Software agents run routine workflows end to end — triaging, reconciling, routing, drafting, and acting within defined boundaries. Humans step up to design and govern the system itself: setting objectives, defining risk thresholds, establishing escalation rules, auditing outcomes, and stepping in where judgement or accountability genuinely matters.

Moving from *in* the loop to *above* it is not a software upgrade. It is a change in what management — and individual craftsmanship — is for.

### The Executive Trap

Most leadership teams still treat AI as a technology rollout. They fund a central programme, distribute tools across departments, celebrate a handful of promising demos, and wonder twelve months later why costs, cycle times, and growth look much the same as before.

The bottleneck is rarely technical. You cannot drop autonomous workflows into an operating model built around manual handoffs, functional silos, and activity-based incentives.

Consider what happens in practice. If a manager's standing still depends on the size of their team, they have little reason to redesign a process to run with a fraction of the manual touches. If decision rights are unclear when an automated workflow makes a borderline call, cautious teams quietly reinsert manual sign-offs just to stay safe. And if governance only reviews systems once a year in committee, teams either stall while waiting for approval or work around policy altogether.

Without changes to structure, accountability, and incentives, AI simply automates fragments of an old way of working.

### What Leading Above the Loop Requires

Stepping above the loop asks senior leaders to make four concrete shifts:

1. **Redesign workflows around outcomes, not tasks.** Stop asking where AI can shave ten minutes off an existing step. Look at complete processes — customer onboarding, procurement, credit review, financial close, service resolution — and ask how they should work when routine cases run automatically and people focus on exceptions.
2. **Make decision rights and escalation explicit.** Autonomy only works inside clear boundaries. Leadership needs to define, in plain terms, what a workflow may decide on its own, what triggers human review, and which named executive owns the result. Execution can be delegated to software; accountability cannot.
3. **Move governance from periodic sign-off to continuous oversight.** Traditional governance relies on upfront business cases and annual audits. Systems operating at machine speed require runtime controls: clear audit trails, measurable quality thresholds, and fast intervention mechanisms so boards can delegate execution without losing control.
4. **Align roles and incentives with system ownership.** Reward managers for the reliability, speed, and quality of the systems they run rather than the volume of manual effort they supervise. That also means investing deliberately in the people making this transition — fewer operators of repetitive tasks, more owners of processes, data, and judgement.

None of these shifts can be outsourced to an IT department. They sit squarely on the agenda of the CEO, the executive committee, and the board — and they reshape what it means to do great work in every individual role.

### Why I Am Writing *Above the Loop*

The technology is advancing faster than most management playbooks, yet too much of the public conversation is still split between technical detail and loud, abstract predictions. Far less is written plainly about what this shift means for the leaders running real organisations and the individuals whose roles are evolving in real time.

*Above the Loop* is my personal space to think through that transition in public — from boardroom operating models down to how individual roles like the Account Executive evolve when routine work moves inside automated loops. There is no pitch here, just structured thinking and an open conversation.

If you are a CEO, board member, or practitioner wrestling with these questions, I would welcome hearing what you are seeing and where the friction lies. Feel free to reach out and compare notes.

— Hans Verbeeck`,
  },
]

export function getEssay(slug: string): Essay | undefined {
  return essays.find((essay) => essay.slug === slug)
}

export function essaysNewestFirst(): Essay[] {
  return [...essays].sort((a, b) => b.number - a.number)
}

export function foundingEssay(): Essay {
  const essay = essays.find((item) => item.tag === 'Founding Essay') ?? essays[0]
  if (!essay) {
    throw new Error('At least one essay is required.')
  }
  return essay
}
