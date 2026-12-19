import type { AIProvider } from "@cvforge/ai/types";
import { isDirectAiProvider } from "@cvforge/ai/types";

type AiProviderCapabilityInput = {
	provider: AIProvider;
	baseURL?: string | null;
};

export function isDirectOpenAIProvider(input: Pick<AiProviderCapabilityInput, "provider" | "baseURL">) {
	return input.provider === "openai" && isDirectAiProvider(input);
}
