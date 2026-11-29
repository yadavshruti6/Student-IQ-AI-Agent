"use client";

import {
  MessageInput,
  MessageInputSubmitButton,
  MessageInputTextarea,
  MessageInputToolbar,
} from "@/components/tambo/message-input";
import { ScrollableMessageContainer } from "@/components/tambo/scrollable-message-container";
import {
  ThreadContent,
  ThreadContentMessages,
} from "@/components/tambo/thread-content";
import { components, tools } from "@/lib/tambo";
import { TamboProvider } from "@tambo-ai/react";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import { useState } from "react";
import { SettingsPanel } from "./components/settings-panel";

export default function InteractablesPage() {
  const [isChatOpen, setIsChatOpen] = useState(true);

  return (
    <TamboProvider
      apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
      components={components}
      tools={tools}
      tamboUrl={process.env.NEXT_PUBLIC_TAMBO_URL}
    >
      <div className="flex h-screen bg-gray-50">
        {/* Mobile backdrop — closes the chat drawer on tap */}
        {isChatOpen && (
          <button
            type="button"
            aria-label="Close chat panel"
            onClick={() => setIsChatOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
          />
        )}

        {/* Chat Sidebar — overlay drawer on mobile, in-flow column on md+ */}
        <div
          className={`relative fixed inset-y-0 left-0 z-40 flex w-[85vw] max-w-80 flex-col border-r border-gray-200 bg-white shadow-xl transition-transform duration-300 md:static md:z-auto md:shadow-none ${
            isChatOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          } ${isChatOpen ? "md:w-80" : "md:w-0 md:overflow-hidden md:border-r-0"}`}
        >
          {isChatOpen && (
            <>
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Chat Assistant
                </h2>
              </div>

              <ScrollableMessageContainer className="flex-1 p-4">
                <ThreadContent variant="default">
                  <ThreadContentMessages />
                </ThreadContent>
              </ScrollableMessageContainer>

              <div className="p-4 border-t border-gray-200">
                <MessageInput variant="bordered">
                  <MessageInputTextarea placeholder="Update the settings..." />
                  <MessageInputToolbar>
                    <MessageInputSubmitButton />
                  </MessageInputToolbar>
                </MessageInput>
              </div>
            </>
          )}

          {/* Toggle Button */}
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="absolute -right-10 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-r-lg p-2 hover:bg-gray-50"
          >
            {isChatOpen ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Main Content */}
        <div className="min-w-0 flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            <SettingsPanel />
          </div>
        </div>

        {/* Mobile-only button to reopen the chat drawer (the in-drawer
            toggle slides off-screen with the drawer when it is closed) */}
        {!isChatOpen && (
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-gray-900 shadow-lg ring-1 ring-gray-200 md:hidden"
          >
            <MessageSquare className="h-4 w-4" />
            Chat
          </button>
        )}
      </div>
    </TamboProvider>
  );
}
