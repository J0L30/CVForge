import type { IconName } from "@cvforge/ui/components/icon";
import { t } from "@lingui/core/macro";

/** The project's own pages, under Settings on desktop and as rows on the phone's Settings root. */
export const getProjectLinks = (): { href: string; label: string; icon: IconName }[] => [
	{ href: "https://docs.rxresu.me", label: t`Docs`, icon: "book-open" },
	{ href: "https://github.com/J0L30/CVForge", label: t`Source`, icon: "code" },
	{ href: "https://github.com/J0L30/CVForge/issues", label: t`Report a bug`, icon: "bug" },
	{ href: "https://opencollective.com/cvforge/donate", label: t`Donate`, icon: "hand-heart" },
];
