import { expect, it } from "vite-plus/test";
import { isReservedUsername, mistypedAppPath } from "./app-paths";

it.each([
	["/documents", "/dashboard/documents"],
	["/Documents/", "/dashboard/documents"],
	["/today", "/dashboard"],
	["/letters", "/dashboard/cover-letters"],
	["/trash", "/dashboard/trash"],
	["/settings/developer", "/dashboard/settings/developer"],
	["/signin", "/auth/login"],
])("reads %s as the app page %s", (typed, page) => {
	expect(mistypedAppPath(typed)).toBe(page);
});

it.each(["/", "/alex", "/today/extra", "/alex/resume"])("leaves %s to usernames and the site", (typed) => {
	expect(mistypedAppPath(typed)).toBeNull();
});

it.each(["privacy", "self-hosting", "arabic-resume"])("reserves %s so no account page shadows it", (name) => {
	expect(isReservedUsername(name)).toBe(true);
});
