# vietnamese-interface Specification

## Purpose

Provides a fully Vietnamese learner-facing interface for Japanese vocabulary practice while preserving Japanese study content and Vietnamese vocabulary meanings.

## Requirements

### Requirement: Present learner-facing interface text in Vietnamese

The system SHALL present all learner-facing interface copy in Vietnamese, including navigation, lesson and card counts, instructions, input hints, empty states, retry feedback, and completion messages, while preserving Japanese vocabulary and answers.

#### Scenario: Browse lessons

- **WHEN** the learner views the lesson list
- **THEN** headings, descriptions, lesson counts, and empty-data messages are in Vietnamese, and Japanese vocabulary content remains unchanged

#### Scenario: Practice and finish a lesson

- **WHEN** the learner practices a card or reaches a lesson completion state
- **THEN** instructions, input hints, retry feedback, and completion text are in Vietnamese while the Japanese answer remains in its original script

### Requirement: Expose Vietnamese as the interface language

The system SHALL identify Vietnamese as the document language and provide Vietnamese accessible names and descriptions for learner-facing controls and status indicators.

#### Scenario: Assistive technology reads the interface

- **WHEN** a learner uses assistive technology to navigate the application
- **THEN** controls and progress/status information have Vietnamese accessible labels and the document declares Vietnamese as its language

#### Scenario: Browser displays application metadata

- **WHEN** the application document is loaded
- **THEN** its title and description are written in Vietnamese
