#!/usr/bin/env python3
"""Validate the EU compliance source registry."""

from __future__ import annotations

import argparse
import datetime as dt
import sys
from pathlib import Path
from urllib.parse import urlparse

try:
    import yaml
except ImportError:  # pragma: no cover - exercised only when dependency is absent.
    yaml = None


REQUIRED_FIELDS = (
    "id",
    "title",
    "regime",
    "official_url",
    "status",
    "last_reviewed",
    "next_review_due",
    "owner",
    "notes",
    "anchors",
)

ANCHOR_REQUIRED_FIELDS = ("id", "label", "locator")

OFFICIAL_HOSTS = {
    "commission.europa.eu",
    "edpb.europa.eu",
    "eur-lex.europa.eu",
    "www.edpb.europa.eu",
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Validate sources/registry.yaml for the EU compliance MVP."
    )
    parser.add_argument(
        "registry",
        nargs="?",
        default="sources/registry.yaml",
        help="Path to the source registry YAML file.",
    )
    return parser.parse_args()


def parse_iso_date(value: object, field: str, location: str, errors: list[str]) -> dt.date | None:
    if isinstance(value, dt.datetime):
        return value.date()
    if isinstance(value, dt.date):
        return value
    if not isinstance(value, str):
        errors.append(f"{location}: {field} must be an ISO date string (YYYY-MM-DD).")
        return None
    try:
        return dt.date.fromisoformat(value)
    except ValueError:
        errors.append(f"{location}: {field} must be an ISO date string (YYYY-MM-DD).")
        return None


def validate_url(value: object, location: str, errors: list[str]) -> None:
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{location}: official_url must be a non-empty HTTPS URL.")
        return

    if value != value.strip() or any(char.isspace() for char in value):
        errors.append(f"{location}: official_url must not contain whitespace.")
        return

    parsed = urlparse(value)
    host = parsed.hostname.lower() if parsed.hostname else ""
    if parsed.scheme != "https" or not host or not parsed.path:
        errors.append(f"{location}: official_url must be a complete HTTPS URL.")
        return

    if host not in OFFICIAL_HOSTS:
        allowed = ", ".join(sorted(OFFICIAL_HOSTS))
        errors.append(
            f"{location}: official_url host '{host}' is not in the MVP official host allowlist ({allowed})."
        )


def validate_required_fields(source: object, index: int, errors: list[str]) -> str:
    if not isinstance(source, dict):
        errors.append(f"sources[{index}]: source entry must be a mapping.")
        return f"sources[{index}]"

    source_id = source.get("id")
    location = f"sources[{index}]"
    if isinstance(source_id, str) and source_id.strip():
        location = f"{location} ({source_id})"

    for field in REQUIRED_FIELDS:
        value = source.get(field)
        if value is None or (isinstance(value, str) and not value.strip()):
            errors.append(f"{location}: missing required field '{field}'.")

    return location


def validate_anchors(source: dict[object, object], location: str, errors: list[str]) -> None:
    anchors = source.get("anchors")
    if not isinstance(anchors, list) or not anchors:
        errors.append(f"{location}: anchors must be a non-empty list.")
        return

    seen_anchor_ids: dict[str, int] = {}
    for index, anchor in enumerate(anchors):
        anchor_location = f"{location}: anchors[{index}]"
        if not isinstance(anchor, dict):
            errors.append(f"{anchor_location}: anchor entry must be a mapping.")
            continue

        anchor_id = anchor.get("id")
        if isinstance(anchor_id, str) and anchor_id.strip():
            anchor_location = f"{anchor_location} ({anchor_id})"
            if anchor_id in seen_anchor_ids:
                errors.append(
                    f"{anchor_location}: duplicate anchor id also used by anchors[{seen_anchor_ids[anchor_id]}]."
                )
            else:
                seen_anchor_ids[anchor_id] = index

        for field in ANCHOR_REQUIRED_FIELDS:
            value = anchor.get(field)
            if value is None or (isinstance(value, str) and not value.strip()):
                errors.append(f"{anchor_location}: missing required field '{field}'.")
            elif not isinstance(value, str):
                errors.append(f"{anchor_location}: field '{field}' must be a string.")


def validate_registry(data: object, today: dt.date) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["registry root must be a mapping with a 'sources' list."]

    sources = data.get("sources")
    if not isinstance(sources, list):
        return ["registry must contain a top-level 'sources' list."]
    if not sources:
        errors.append("registry must contain at least one source entry.")

    seen_ids: dict[str, int] = {}
    for index, source in enumerate(sources):
        location = validate_required_fields(source, index, errors)
        if not isinstance(source, dict):
            continue

        source_id = source.get("id")
        if isinstance(source_id, str) and source_id.strip():
            if source_id in seen_ids:
                errors.append(
                    f"{location}: duplicate id also used by sources[{seen_ids[source_id]}]."
                )
            else:
                seen_ids[source_id] = index

        validate_url(source.get("official_url"), location, errors)
        validate_anchors(source, location, errors)

        last_reviewed = parse_iso_date(
            source.get("last_reviewed"), "last_reviewed", location, errors
        )
        next_review_due = parse_iso_date(
            source.get("next_review_due"), "next_review_due", location, errors
        )
        if last_reviewed and next_review_due:
            if next_review_due <= last_reviewed:
                errors.append(
                    f"{location}: next_review_due ({next_review_due}) must be after last_reviewed ({last_reviewed})."
                )
            if next_review_due < today:
                errors.append(
                    f"{location}: next_review_due ({next_review_due}) is stale compared to today ({today})."
                )

    return errors


def load_yaml(path: Path) -> object:
    if yaml is None:
        print(
            "ERROR: PyYAML is required to validate the registry. Install it with 'python3 -m pip install PyYAML'.",
            file=sys.stderr,
        )
        raise SystemExit(2)

    try:
        with path.open("r", encoding="utf-8") as handle:
            return yaml.safe_load(handle)
    except FileNotFoundError:
        print(f"ERROR: Registry file not found: {path}", file=sys.stderr)
        raise SystemExit(1)
    except yaml.YAMLError as exc:
        print(f"ERROR: {path}: invalid YAML: {exc}", file=sys.stderr)
        raise SystemExit(1)


def main() -> int:
    args = parse_args()
    path = Path(args.registry)
    data = load_yaml(path)
    errors = validate_registry(data, dt.date.today())

    if errors:
        print(f"ERROR: {path} failed validation:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    source_count = len(data["sources"]) if isinstance(data, dict) else 0
    print(f"OK: validated {source_count} source entries in {path}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
