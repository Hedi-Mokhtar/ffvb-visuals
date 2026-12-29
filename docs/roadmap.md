# Roadmap

The next steps focus on making weekly graphics reliable for Sport Joie Lille. Support for other clubs can follow once the workflow is repeatable.

## Short term · Make data failures visible

- Identify unexpected FFVB responses and distinguish them from weeks with no fixtures. Add fixture coverage for known response variants.
- Report skipped competition codes and conflicting match rows before creating graphics. Establish how to identify a match across overlapping schedule pages.
- Make the FFVB time zone explicit and cover daylight-saving changes in deterministic tests.

## Medium term · Support a reviewed weekly workflow

- Add bounded fetch timeouts and retry transient failures. Record enough context to diagnose the affected club and week.
- Produce a local preview with suggested captions and a checklist for review. Once preview and reruns are reliable, schedule generation and surface failures.
- Move the club logo, display rules and competition labels into a validated configuration. Add a square template alongside the existing portrait output.

## Long term · Validate use by a second club

- Pilot a second club configuration. Use the differences to determine which settings and parsing rules should be shared.
- Evaluate historical match storage to track rescheduled fixtures and revised scores across runs.
- Evaluate website and publishing integrations after the review workflow is in use.
