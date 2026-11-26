Audit and detect functional, trigger, and scope overlaps across multiple agent skills, prompt rules, or markdown skill files. Use when the user asks to check for overlapping skills, merge duplicate skills, audit their skill library, clean up redundant instructions, or compare two or more SKILL.md files in an IDE workspace or LLM chat.

Instructions
Skill Overlap Auditor
Audit a collection of agent skills or instruction files to identify trigger collisions, duplicate rules, and candidates for merging or pruning. Works identically whether reading local skill files in an IDE workspace or analyzing pasted skill definitions in an LLM chat.

When to Use
The user wants to check existing skills for overlapping triggers, scopes, or instructions.
The user is cleaning up their skill library and wants to know which skills to merge, split, or retire.
The user pastes multiple SKILL.md files or points to a skills folder in an IDE and asks for an overlap audit.
Steps
1. Gather All Skill Inputs
In an IDE workspace: Locate and read all SKILL.md files (or rule files in .cursor/rules, .windsurf/rules, .agents/skills, etc.). Extract each skill's name, description, trigger conditions, and core workflow steps.
In an LLM chat: Read all skill definitions provided in the prompt or conversation context. If fewer than two skills are visible, ask the user to paste or point to the skills they want compared before analyzing.
2. Analyze Across Four Overlap Dimensions
Compare every pair of skills and score overlap across:

Trigger & Intent Collision: Do their description fields or "When to Use" rules fire on the same user phrases or contexts?
Functional & Workflow Duplication: Do they execute the same core steps, transformations, or output formats?
Domain & Context Overlap: Do they govern the same project area, codebase layer, or editorial workflow with conflicting rules?
Role & Tone Conflict: Do they assign incompatible personas, formatting rules, or constraints when both might apply?
3. Deliver a Structured Overlap Report
Present findings concisely using this format:

High-Overlap Pairs (Merge or Differentiate): Name the two skills, explain the exact collision (trigger, workflow, or rule), and give one concrete action: Merge into [proposed-name] or Narrow triggers by [specific boundary].
Contradictions & Rule Conflicts: Flag any opposing instructions (for example, one skill requires tables while another forbids them) and propose which rule wins.
Clean / Distinct Skills: Briefly list skills with zero problematic overlap so the user knows what to leave untouched.
Recommended Next Edit: Provide the exact updated description or merged SKILL.md snippet for the highest-priority overlap.
Gotchas
Do not confuse shared vocabulary with real overlap: Two skills mentioning "SEO" or "Markdown" do not overlap unless they compete for the same user intent or output deliverable.
Protect intentional separation: A generator skill and an auditor/reviewer skill on the same topic are complementary, not redundant. Keep them separate unless their triggers collide.
Keep recommendations actionable: Never give vague advice like "consider combining these." Always specify which skill absorbs which, or provide the exact boundary sentence for each description.