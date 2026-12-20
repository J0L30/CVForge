import { createFileRoute } from "@tanstack/react-router";
import { SelfHostingPage } from "@/features/legal/self-hosting-page";
import { getSelfHostingMeta } from "@/libs/seo";

export const Route = createFileRoute("/_home/self-hosting")({
	component: SelfHostingPage,
	head: () => {
		const { title, description } = getSelfHostingMeta();
		return { meta: [{ title }, { name: "description", content: description }] };
	},
});
