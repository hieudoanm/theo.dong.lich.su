import type { Messages } from '@/i18n';

const lookup = (values: Record<string, string>, key: string): string =>
  values[key] ?? key;

export const entityTypeLabel = (messages: Messages, type: string): string =>
  lookup(messages.graph.entityTypes, type);

export const relationshipTypeLabel = (
  messages: Messages,
  type: string
): string => lookup(messages.graph.relationshipTypes, type);

export const relationshipStatusLabel = (
  messages: Messages,
  status: string
): string => lookup(messages.graph.statuses, status);

export const evidenceStatusLabel = (
  messages: Messages,
  status: string | undefined
): string =>
  status
    ? lookup(messages.graph.evidenceStatuses, status)
    : messages.graph.unknown;

export const identityStatusLabel = (
  messages: Messages,
  status: string
): string => lookup(messages.graph.identityStatuses, status);

export const evidenceModeLabel = (messages: Messages, mode: string): string =>
  lookup(messages.graph.evidenceModes, mode);

export const reviewerTypeLabel = (
  messages: Messages,
  reviewerType: string | undefined
): string =>
  reviewerType
    ? lookup(messages.graph.reviewerTypes, reviewerType)
    : messages.graph.unknown;

export const sourceVerificationLabel = (
  messages: Messages,
  verification: string | null | undefined
): string =>
  verification
    ? lookup(messages.graph.sourceVerifications, verification)
    : messages.graph.unknown;

export const sourceTypeLabel = (
  messages: Messages,
  sourceType: string | null | undefined
): string =>
  sourceType
    ? lookup(messages.graph.sourceTypes, sourceType)
    : messages.graph.unknown;

export const humanReviewStatusLabel = (
  messages: Messages,
  status: string
): string => lookup(messages.graph.humanReviewStatuses, status);

export const datePrecisionLabel = (
  messages: Messages,
  precision: string | undefined
): string =>
  precision
    ? lookup(messages.graph.datePrecisions, precision)
    : messages.graph.unknown;

export const dateCertaintyLabel = (
  messages: Messages,
  certainty: string | undefined
): string =>
  certainty
    ? lookup(messages.graph.dateCertainties, certainty)
    : messages.graph.unknown;
