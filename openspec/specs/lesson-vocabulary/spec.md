# lesson-vocabulary Specification

## Purpose

Provides playable, lesson-scoped Japanese vocabulary from curated local app data, without requiring the learner's source spreadsheet at runtime.

## Requirements

### Requirement: Load lessons from bundled curated data

The system SHALL load ordered lessons and cards from the curated vocabulary data distributed with the application, preserving lesson and card order.

#### Scenario: Load bundled lessons

- **WHEN** the app starts with its curated vocabulary data available
- **THEN** the system returns the playable lessons and their cards in the defined order without accessing an external CSV or the user's Downloads directory

#### Scenario: Data unavailable or empty

- **WHEN** curated data cannot be loaded or contains no playable cards
- **THEN** the learner sees a clear empty-data message rather than a broken or empty practice session

### Requirement: Only playable vocabulary is presented

The system SHALL include standalone vocabulary and short vocabulary phrases with a Vietnamese meaning and an unambiguous complete kana answer. It SHALL exclude complete sentences, sentence fragments, unusable entries, and lessons containing no playable cards.

#### Scenario: Mixed vocabulary and sentences

- **WHEN** source material contains both a standalone word or short vocabulary phrase and a complete sentence
- **THEN** the curated data includes the word or phrase and excludes the sentence

#### Scenario: Part of speech does not imply a playable card

- **WHEN** an entry is marked as a noun or verb but is a complete sentence or lacks a complete kana answer
- **THEN** the entry is not included as a playable card

#### Scenario: Empty lesson

- **WHEN** a lesson heading has no usable vocabulary entries
- **THEN** that lesson is omitted from the playable lesson list

### Requirement: Keep source spreadsheet out of runtime

The system SHALL use curated application data at runtime and SHALL NOT require, read, or parse the original source CSV to provide lessons.

#### Scenario: App runs without source CSV

- **WHEN** the original spreadsheet is absent from the machine
- **THEN** the learner can still select and practice every lesson represented by the curated data
