# vocabulary-practice Specification

## Purpose

Enables focused Vietnamese-to-Japanese vocabulary recall within one selected lesson, advancing only when the learner enters the expected kana answer.

## Requirements

### Requirement: Select a single lesson for practice

The system SHALL let the learner choose a playable lesson and practice only that lesson's vocabulary, showing their current position within it.

#### Scenario: Start a selected lesson

- **WHEN** the learner selects a lesson from the lesson list
- **THEN** the first card shows that lesson's Vietnamese meaning and progress within that lesson, without cards from other lessons

### Requirement: Hide the Japanese answer before submission

The system SHALL display the Vietnamese meaning as the card prompt and keep the Japanese answer out of the visible card until the learner answers correctly.

#### Scenario: Newly displayed card

- **WHEN** a card is first shown
- **THEN** the Vietnamese prompt and answer input are visible, while the Japanese answer is not shown on the card

### Requirement: Require correct kana for progression

The system SHALL require the complete Japanese kana answer for the current vocabulary entry in its expected hiragana or katakana script; a wrong answer SHALL NOT advance the card. It SHALL NOT accept romaji, kanji, or a different kana script in place of the expected answer.

#### Scenario: Correct answer advances

- **WHEN** the learner submits the exact expected kana answer for the current card
- **THEN** the next card in the same lesson is shown, or the lesson is completed if this was its final card

#### Scenario: Wrong script does not advance

- **WHEN** the expected answer is `ケーキ` and the learner submits `けーき`
- **THEN** the card remains current and the learner is prompted to retry

#### Scenario: Wrong answer remains hidden

- **WHEN** the learner submits a wrong or empty answer
- **THEN** the card remains current, retry feedback is shown, and the correct Japanese answer is not disclosed

### Requirement: End a completed lesson

The system SHALL show a completion state after the last correctly answered card and allow the learner to return to the lesson list.

#### Scenario: Finish selected lesson

- **WHEN** the final card in the selected lesson is answered correctly
- **THEN** the learner sees that the lesson is complete and can choose another lesson
