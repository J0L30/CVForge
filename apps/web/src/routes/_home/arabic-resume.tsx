import { createFileRoute } from "@tanstack/react-router";
import { ArabicResumePage } from "@/features/legal/arabic-page";
import { getArabicResumeMeta } from "@/libs/seo";

export const Route = createFileRoute("/_home/arabic-resume")({
	component: ArabicResumePage,
	thead: () => {
		const { title, description } = getArabicResumeMeta();
		return { meta: [{ title }, { name: "description", content: description }] };
	},
});
