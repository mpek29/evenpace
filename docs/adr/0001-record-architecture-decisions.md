# 1. Record architecture decisions

- **Status:** accepted
- **Date:** 2026-08-03

## Context

EvenPace started from a design handoff, not from a backlog. The handoff
answers "what does each screen look like". It does not answer "why does the
plan generator live in `core/` instead of a store", or "why is there no
native date picker yet". Those answers exist only in the head of whoever
wrote the code, on the day they wrote it.

## Decision

Record significant decisions as Architecture Decision Records in `docs/adr/`,
numbered sequentially, in the style Michael Nygard described.

A decision counts as significant if reversing it would touch more than one
directory, or if the obvious alternative looks better until you know
something the code does not say.

An ADR is immutable once accepted. Changing course means a new record that
supersedes the old one.

## Consequences

Code comments explain mechanism, ADRs explain choice. Neither has to do the
other's job.
