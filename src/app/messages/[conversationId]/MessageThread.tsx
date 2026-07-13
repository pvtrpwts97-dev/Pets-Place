"use client";

import { useEffect, useRef, useState } from "react";
import { useFormState } from "react-dom";
import { createClient } from "@/lib/supabase/client";
import { sendMessage, type MessageFormState } from "../actions";
import { SubmitButton } from "@/components/SubmitButton";
import type { Message } from "@/types/database";

const initialState: MessageFormState = { error: null };

export function MessageThread({
  conversationId,
  currentUserId,
  initialMessages,
}: {
  conversationId: string;
  currentUserId: string;
  initialMessages: Message[];
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [state, formAction] = useFormState(sendMessage, initialState);
  const bottomRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Live-update the thread as new messages come in (Realtime is enabled on
  // the messages table in supabase/schema.sql).
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          setMessages((prev) => {
            const incoming = payload.new as Message;
            if (prev.some((m) => m.id === incoming.id)) return prev;
            return [...prev, incoming];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  useEffect(() => {
    if (!state.error) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="flex h-[60vh] flex-col rounded-xl bg-white shadow-card">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="font-body text-sm text-ink/50">
            No messages yet — say hello.
          </p>
        )}
        <ul className="flex flex-col gap-2">
          {messages.map((message) => {
            const mine = message.sender_id === currentUserId;
            return (
              <li
                key={message.id}
                className={`max-w-[75%] rounded-2xl px-4 py-2 font-body text-sm ${
                  mine
                    ? "ml-auto bg-purple text-lavender"
                    : "bg-lavender text-ink"
                }`}
              >
                {message.body}
              </li>
            );
          })}
        </ul>
        <div ref={bottomRef} />
      </div>

      <form
        ref={formRef}
        action={formAction}
        className="flex gap-2 border-t border-purple/10 p-3"
      >
        <input type="hidden" name="conversation_id" value={conversationId} />
        <input
          name="body"
          required
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-purple/20 px-4 py-2 font-body text-sm focus:border-purple focus:outline-none"
        />
        <SubmitButton pendingText="Sending...">Send</SubmitButton>
      </form>
      {state.error && (
        <p className="px-4 pb-3 font-body text-xs text-collar">{state.error}</p>
      )}
    </div>
  );
}
