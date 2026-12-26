"use client";

import { useSubscription } from "@/hooks/useSubscription";

/**
 * Coach chat-quota state derived from the subscription.
 *
 * Paid tiers get a fixed number of coach chats per period; `atChatCap` reports
 * whether the user has exhausted them. Unlimited users get zero limits, which
 * consumers treat as "no limit to show".
 */
export function useCoachQuota() {
  const { data: sub } = useSubscription();
  const quota = sub?.is_unlimited ? undefined : sub?.coach;
  const chatsUsed = quota?.chats_used ?? 0;
  const chatsLimit = quota?.chats_limit ?? 0;
  const chatsRemaining = Math.max(0, chatsLimit - chatsUsed);
  const msgsPerChat = quota?.msgs_per_chat ?? 0;
  return { chatsUsed, chatsLimit, chatsRemaining, msgsPerChat, atChatCap: !!quota && chatsRemaining <= 0 };
}
