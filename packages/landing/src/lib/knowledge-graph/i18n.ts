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
