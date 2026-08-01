#!/usr/bin/env python3
"""Validate Product Lab Agent Skill structure without third-party packages."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILLS_ROOT = ROOT / ".agents" / "skills"
REQUIRED_SKILLS = {
    "problem-opportunity-framing",
    "prototype-strategy",
    "validation-learning",
    "application-experience-design",
    "interaction-state-coverage",
    "design-critique",
    "accessibility-review",
}


def parse_frontmatter(text: str) -> dict[str, str]:
    if not text.startswith("---\n"):
        raise ValueError("SKILL.md must begin with YAML frontmatter")
    end = text.find("\n---\n", 4)
    if end == -1:
        raise ValueError("SKILL.md frontmatter is not closed")
    block = text[4:end]
    data: dict[str, str] = {}
    current_key: str | None = None
    for raw in block.splitlines():
        line = raw.rstrip()
        match = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if match:
            current_key = match.group(1)
            value = match.group(2).strip()
            data[current_key] = "" if value in {">", "|"} else value.strip('"\'')
        elif current_key and line.startswith("  "):
            data[current_key] = (data[current_key] + " " + line.strip()).strip()
    return data


def main() -> int:
    errors: list[str] = []
    if not SKILLS_ROOT.exists():
        errors.append(f"Missing skills directory: {SKILLS_ROOT}")
    else:
        present = {p.name for p in SKILLS_ROOT.iterdir() if p.is_dir()}
        missing = REQUIRED_SKILLS - present
        if missing:
            errors.append(f"Missing required skills: {', '.join(sorted(missing))}")

    present = (
        {p.name for p in SKILLS_ROOT.iterdir() if p.is_dir()}
        if SKILLS_ROOT.exists()
        else set()
    )
    for skill_name in sorted(present):
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", skill_name):
            errors.append(f"{skill_name}: directory name must be lowercase hyphen-case")
        skill_dir = SKILLS_ROOT / skill_name
        skill_file = skill_dir / "SKILL.md"
        if not skill_file.exists():
            errors.append(f"{skill_name}: missing SKILL.md")
            continue
        try:
            metadata = parse_frontmatter(skill_file.read_text(encoding="utf-8"))
        except ValueError as exc:
            errors.append(f"{skill_name}: {exc}")
            continue
        if metadata.get("name") != skill_name:
            errors.append(
                f"{skill_name}: frontmatter name must match directory name, got {metadata.get('name')!r}"
            )
        description = metadata.get("description", "")
        if not description:
            errors.append(f"{skill_name}: missing description")
        elif len(description) > 1024:
            errors.append(f"{skill_name}: description exceeds 1024 characters")

        if "TODO" in skill_file.read_text(encoding="utf-8"):
            errors.append(f"{skill_name}: unresolved TODO in SKILL.md")

        eval_file = skill_dir / "evals" / "trigger-evals.json"
        if not eval_file.exists():
            errors.append(f"{skill_name}: missing evals/trigger-evals.json")
        else:
            try:
                records = json.loads(eval_file.read_text(encoding="utf-8"))
                if not isinstance(records, list) or not records:
                    errors.append(f"{skill_name}: trigger evals must be a non-empty list")
                    records = []
                trigger_values: set[bool] = set()
                for index, record in enumerate(records):
                    if not isinstance(record, dict) or set(record) != {"query", "should_trigger"}:
                        errors.append(f"{skill_name}: invalid eval record at index {index}")
                        continue
                    if not isinstance(record["query"], str) or not record["query"].strip():
                        errors.append(f"{skill_name}: eval query at index {index} must be non-empty")
                    if not isinstance(record["should_trigger"], bool):
                        errors.append(
                            f"{skill_name}: should_trigger at index {index} must be boolean"
                        )
                    else:
                        trigger_values.add(record["should_trigger"])
                if trigger_values != {True, False}:
                    errors.append(
                        f"{skill_name}: trigger evals must include positive and near-miss cases"
                    )
            except json.JSONDecodeError as exc:
                errors.append(f"{skill_name}: invalid trigger eval JSON: {exc}")

    if errors:
        print("Skill validation failed:\n")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Validated {len(REQUIRED_SKILLS)} Product Lab skills in {SKILLS_ROOT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
