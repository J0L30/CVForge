import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/features/legal/privacy-page";
import { getPrivacyMeta } from "@/libs/seo";

export const Route = createFileRoute("/_home/privacy")({
	component: PrivacyPage,
	head: () => {
		const { title, description } = getPrivacyMeta();
		return { meta: [{ title }, { name: "description", content: description }] };
	},
});
