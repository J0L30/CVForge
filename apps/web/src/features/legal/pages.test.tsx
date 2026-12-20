// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { ArabicResumePage } from "./arabic-page";
import { PrivacyPage } from "./privacy-page";
import { SelfHostingPage } from "./self-hosting-page";

describe("privacy page", () => {
	it("explains data controls and links to account settings", () => {
		render(<PrivacyPage />);
		expect(screen.getByRole("heading", { level: 1, name: /your resume is your data/i })).toBeTruthy();
		expect(screen.getByRole("heading", { name: /your controls/i })).toBeTruthy();
		const exportLinks = screen.getAllByRole("link", { name: /export your data/i });
		expect(exportLinks[0]?.getAttribute("href")).toBe("/dashboard/settings/account");
		expect(screen.getByRole("link", { name: /self-hosting guide/i }).getAttribute("href")).toBe("/self-hosting");
		expect(screen.getByText(/no ads, no tracking scripts/i)).toBeTruthy();
	});
});

describe("self-hosting page", () => {
	it("shows a free compose quick start and configuration notes", () => {
		render(<SelfHostingPage />);
		expect(screen.getByRole("heading", { level: 1, name: /run cvforge on your own server/i })).toBeTruthy();
		expect(screen.getByText(/docker compose up -d --build/)).toBeTruthy();
		expect(screen.getByText(/No paid API is needed/i)).toBeTruthy();
		expect(screen.getByRole("link", { name: /privacy and data controls/i }).getAttribute("href")).toBe("/privacy");
	});
});

describe("arabic resume page", () => {
	it("renders right-to-left Arabic content and RTL capabilities", () => {
		const { container } = render(<ArabicResumePage />);
		expect(screen.getByRole("heading", { level: 1, name: /right-to-left layout/i })).toBeTruthy();
		const rtlSection = container.querySelector('[lang="ar"][dir="rtl"]');
		expect(rtlSection).toBeTruthy();
		expect(rtlSection?.textContent).toContain("سيرة ذاتية عربية");
		expect(screen.getByText(/Automatic Arabic font fallback/i)).toBeTruthy();
		expect(screen.getByRole("link", { name: /browse templates/i }).getAttribute("href")).toBe("/resume-templates");
	});
});
