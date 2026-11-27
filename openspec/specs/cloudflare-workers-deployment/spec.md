# cloudflare-workers-deployment Specification

## Purpose

Defines a supported production deployment path for the server-rendered vocabulary application on Cloudflare Workers, replacing its current Node-oriented hosting workflow.

## Requirements

### Requirement: Run the application on Cloudflare Workers

The system SHALL provide a production build that runs the application, including server rendering and static assets, in the Cloudflare Workers runtime.

#### Scenario: Build and serve the production application

- **WHEN** an operator builds and deploys the application using its documented Cloudflare Workers workflow
- **THEN** the deployed Worker serves the application and its static assets without requiring a separate Node server

#### Scenario: Preserve application behavior after deployment

- **WHEN** a learner opens the deployed application
- **THEN** lesson selection, vocabulary practice, and client-side navigation work as they do in the local application

### Requirement: Provide a repeatable Cloudflare development and deployment workflow

The system SHALL provide documented commands and configuration for building, locally previewing, and deploying the application to Cloudflare Workers.

#### Scenario: Preview a production build locally

- **WHEN** an operator follows the documented local preview workflow
- **THEN** the production-targeted build can be exercised locally in a Cloudflare-compatible runtime before deployment

#### Scenario: Deploy the application

- **WHEN** an operator follows the documented deployment workflow with the required Cloudflare account access
- **THEN** the build is published as the configured Cloudflare Worker
