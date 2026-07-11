/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useChatStore } from '../store/chat.store';
import { useFutureAIStore } from '../store/future-ai.store';

export function useAI() {
  const { chatMessages, chatLoading, sendMessage, clearChat } = useChatStore();
  const { recoveryEngineActive, investmentCommitteeThreshold, catalystEngineSensitivity } = useFutureAIStore();

  return {
    chatMessages,
    chatLoading,
    sendMessage,
    clearChat,
    recoveryEngineActive,
    investmentCommitteeThreshold,
    catalystEngineSensitivity,
  };
}
