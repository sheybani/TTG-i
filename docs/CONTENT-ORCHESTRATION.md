# TTG-I Content Orchestration

## Purpose

Turn the public TTG-I experiment history into clear, interesting, evidence-led social content without confusing conceptual visualization with demonstrated technology.

## Responsibility split

### Cathy — content and distribution lane

- Maintain an editorial calendar and social content backlog.
- Adapt approved project updates to the format and audience of each selected platform.
- Draft captions, short scripts, carousels, build notes, and release announcements.
- Recommend scheduling, publishing tools, and lightweight performance reviews.
- Preserve the creator's voice and avoid hype that overstates technical results.

### Technical lane — implementation and verification

- Maintain the interactive prototype, source code, and experiment notes.
- Verify what has actually been implemented and tested.
- Supply screenshots, short recordings, measurements, and relevant source links.
- Review technical wording before publication.

### Owner approval

- The repository is a public work record.
- Public posts remain drafts until the owner approves them.
- No social account credentials, tokens, private messages, analytics exports, or personal data belong in this repository.
- No account is connected and no post is published by this document.

## Editorial pillars

1. **Build log:** what changed in the prototype, with a link to the commit.
2. **Visual exploration:** gateway geometry, lighting, particles, interaction and animation.
3. **Concept notes:** the TTG structure, node layout, possible field-control ideas and transport scenarios.
4. **Engineering questions:** energy, heat, materials, stability, controls, safety and measurable constraints.
5. **Evidence checks:** what is established, what is a hypothesis, and what remains speculative.
6. **Performance and accessibility:** browser rendering cost, GPU behavior, mobile fallback and reduced-motion support.

## Required claim labels

Use one of these labels where it helps the reader:

- **Implemented:** present in the repository and confirmed by a code or browser check.
- **Observed:** visible in a recorded test, with context and limitations.
- **Engineering question:** something that could be investigated with measurable methods.
- **Hypothesis:** an idea requiring evidence.
- **Speculative:** beyond demonstrated capability.
- **Fictional visualization:** a storytelling effect, not a physical demonstration.

Never describe a glow, animation, coherence percentage, or rendered field pattern as a measurement unless a real measurement method and data source exist.

## Content workflow

1. Retrieve the relevant project notes and source files before drafting (RAG first).
2. Record the source, commit, test status, and claim label for each technical update.
3. Create one primary narrative in the creator's voice.
4. Ask Cathy to adapt the approved narrative into platform-specific drafts.
5. Check every technical claim against the repository and experiment notes.
6. Obtain owner approval before scheduling or publishing.
7. Record the final post URL, publication date, and useful audience feedback in the content log.

## Suggested first content sequence

1. **Project introduction:** why TTG-I is public and what the lab is exploring.
2. **First experiment:** a triangular gateway rendered in Three.js; label all field effects as illustrative.
3. **Interaction diary:** orbit, zoom, activate, and local browser persistence.
4. **Design rationale:** why a triangular three-node structure is the current visual starting point.
5. **Research boundary:** known physics versus speculative transportation concepts.
6. **Next experiment:** field-line visualization and a documented performance check.

## Minimum quality gate

Before a post is approved, confirm:

- The linked repository or commit is public and reachable.
- Screenshots or video reflect the actual current build.
- The post does not imply untested performance or physical feasibility.
- Personal data, credentials, private configuration, and third-party copyrighted assets are excluded.
- The final copy fits the target platform and is readable without relying on visual effects alone.
