# Source Verification Architecture

**Scope:** First implementation contract for the Systematic Theology Research Agent.  
**Status:** Adapter-ready design; no live provider, crawler, database, or external verification service is connected yet.

## 1. Design goals
- Make every research claim traceable to evidence.
- Separate source discovery, retrieval, claim matching, verification, and human approval.
- Prevent an accessible URL or search result from being mistaken for verified support.
- Support Bible translations, primary historical documents, scholarly works, and tradition-specific sources.
- Keep provider and storage choices replaceable.

## 2. Logical flow

~~~text
Research question
      |
      v
Research planner
      |
      +--> Biblical passage candidates
      +--> Primary historical/theological sources
      +--> Scholarly secondary sources
      |
      v
Source registry (metadata + provenance)
      |
      v
Retriever / document reader
      |
      v
Claim-to-evidence matcher
      |
      v
Verification rules engine
      |
      +--> verified
      +--> needs_verification
      +--> unverified
      |
      v
Structured research draft
      |
      v
Human theological review
      |
      v
Approved teaching output / export
~~~

## 3. Core records
### Source record
A source record should include:
- stable internal ID;
- source type (Bible, primary document, scholarly book/article, official church source, reference work, web page);
- title and author/editor;
- publisher or issuing body;
- publication date and edition;
- Bible translation/version where applicable;
- URL or DOI where available;
- page, chapter, section, paragraph, or verse range;
- access/retrieval timestamp;
- content hash or immutable snapshot identifier when legally and technically permitted;
- language;
- verification status and verification notes.

Missing metadata remains unknown; do not infer it.

### Claim record
Each claim should include:
- claim text;
- evidence kind (biblical text, exegetical observation, historical claim, theological synthesis, tradition-specific position, inference, open question);
- associated source IDs and exact locations;
- confidence / qualification;
- counter-evidence or alternative readings;
- reviewer notes.

### Verification event
Store who/what performed the check, when, what exact source version/location was checked, and the result. Automated retrieval is not equivalent to human verification.

## 4. Verification states
| State | Meaning | Permitted use |
|---|---|---|
| verified | Exact source and relevant passage/location were checked and support the associated claim. | May be cited as checked evidence, subject to human theological review. |
| needs_verification | Source is identifiable or retrieved, but the relevant passage, version, or metadata is not yet confirmed. | May appear in a clearly marked research lead, not as established support. |
| unverified | Source identity, content, or claim support is not sufficiently checked. | Must not be represented as evidence; show only as an unresolved lead if useful. |

A URL returning HTTP success proves only that a resource was reachable. A search result proves only that a search engine returned a match. Neither proves that the source supports the claim.

## 5. Verification rules
### Biblical references
- Confirm book, chapter, verse, and canon naming.
- Confirm the translation/version for direct quotations.
- Check quoted wording against that version.
- Record whether a statement is quotation or paraphrase.
- For an interpretive claim, retain passage context and note relevant counter-texts.

### Historical and scholarly sources
- Confirm title, author/editor, publisher, edition/date, and cited page/section where available.
- Inspect the actual source passage, not only an abstract or search snippet.
- Distinguish primary-source wording from a secondary author's interpretation.
- Record unavailable page numbers as unavailable; never fabricate them.

### Claim support
- Verify that the source actually supports the attached claim.
- A source can be authentic but irrelevant or misrepresented; record this as a failed match.
- Material disputed claims should ideally have more than one independent, appropriate source and should include significant counter-evidence.

## 6. Suggested service boundaries
Implement as interfaces so providers can be selected later:
- SourceDiscoveryAdapter: returns candidate source metadata.
- SourceRetrievalAdapter: retrieves text or a permitted document snapshot.
- BibleTextAdapter: provides licensed/authorized Bible text and version metadata.
- ClaimEvidenceMatcher: proposes source-to-claim links with explanatory spans.
- VerificationService: applies deterministic completeness checks and records verification events.
- HumanReviewService: records reviewer, decision, notes, and timestamp.

Do not scrape copyrighted books or Bible translations without permission. Respect provider terms, licensing, rate limits, and access restrictions.

## 7. Review gates
1. **Discovery gate:** candidates have source type and enough metadata to identify them.
2. **Retrieval gate:** exact source content/location is accessible and provenance recorded.
3. **Claim-support gate:** relevant passage has been checked against the claim.
4. **Theological review gate:** a human checks exegesis, tradition representation, counter-evidence, and application.
5. **Publication gate:** only approved drafts can be exported as teaching-ready content.

The agent may assist at every gate but cannot self-approve.

## 8. Failure behavior
- If a source cannot be accessed, preserve it as needs_verification or unverified.
- If the cited location is missing, ask for the edition/page or remove the precise citation.
- If a claim has no adequate support, mark it as an inference or open question, or omit it.
- If sources conflict, report the conflict and represent positions fairly.
- If the Bible version is unknown, do not present exact wording as a quotation.

## 9. Current implementation boundary
The repository currently has no AI provider integration, source database, Bible API, retrieval pipeline, or human-review persistence. This document and the shared TypeScript contracts define intended behavior; they do not claim that live source verification is operational.
