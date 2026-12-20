const section = "flex flex-col gap-3";
const heading = "font-display text-[clamp(24px,3vw,34px)] leading-tight text-ink";
const body = "text-[15px]/6 text-ink-2";
const list = "flex list-disc flex-col gap-1.5 ps-5 text-[15px]/6 text-ink-2";
const pad = "mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-16 sm:px-8";

/**
 * Public privacy and data controls page. Describes behaviour that the application implements, so it stays true for
 * every self-hosted instance and does not depend on a hosted service or a paid API.
 */
export function PrivacyPage() {
	return (
		<main id="main-content" className={pad}>
			<header className="flex flex-col gap-3">
				<p className="font-mono text-xs tracking-wide text-ink-3 uppercase">CVForge · Privacy</p>
				<h1 className="font-display text-[clamp(34px,5vw,52px)] leading-[1.05] text-ink">Your resume is your data.</h1>
				<p className="max-w-2xl text-[17px]/7 text-ink-2">
					CVForge has no ads, no tracking scripts and no analytics profile. It only keeps what you enter so the editor,
					sharing links and exports work. This page explains what is stored and how to take it with you or remove it.
				</p>
			</header>

			<section className={section} aria-labelledby="privacy-stored">
				<h2 id="privacy-stored" className={heading}>
					What the application stores
				</h2>
				<ul className={list}>
					<li>Your account details: name, username, email, password hash, linked sign-in providers and passkeys.</li>
					<li>Your resumes, cover letters, versions, tags and job applications, including their contents.</li>
					<li>Files you upload, such as profile pictures and documents attached to applications.</li>
					<li>Assistant conversations and saved AI settings, only when you use those features.</li>
					<li>Public view and download counts for shared resumes, stored without visitor profiles.</li>
				</ul>
				<p className={body}>
					On a self-hosted instance, the database and upload storage belong to whoever runs the server. CVForge does not
					send data anywhere else unless you turn on a feature that needs it.
				</p>
			</section>

			<section className={section} aria-labelledby="privacy-ai">
				<h2 id="privacy-ai" className={heading}>
					AI and web access are optional
				</h2>
				<p className={body}>
					Nothing is sent to an AI provider until you add a provider and ask for an AI action. Provider keys are
					encrypted before they are stored, and the key is never returned to the browser after you save it. If the
					operator of a self-hosted server configures a shared AI provider, the server&apos;s rules page explains that
					use before you send a request. Web search and page reading also run only when you use them.
				</p>
			</section>

			<section className={section} aria-labelledby="privacy-sharing">
				<h2 id="privacy-sharing" className={heading}>
					Sharing is off by default
				</h2>
				<ul className={list}>
					<li>New resumes are private. A public link only exists after you publish the resume.</li>
					<li>
						You can add a password, hide contact details, hide sections or items, and hide the resume from search
						engines.
					</li>
					<li>Turning sharing off or deleting the resume stops the public page and downloads.</li>
					<li>
						Only strictly needed sign-in cookies are used. Public pages work without cookies unless you unlock a
						password-protected resume.
					</li>
				</ul>
			</section>

			<section className={section} aria-labelledby="privacy-controls">
				<h2 id="privacy-controls" className={heading}>
					Your controls
				</h2>
				<ul className={list}>
					<li>
						<a className="text-accent-text underline underline-offset-4" href="/dashboard/settings/account">
							Export your data
						</a>{" "}
						as a JSON archive, with optional uploaded files, from Settings → Account.
					</li>
					<li>
						<a className="text-accent-text underline underline-offset-4" href="/dashboard/settings/account">
							Delete your account
						</a>{" "}
						from the same page. This removes your account, documents and stored uploads. It cannot be undone.
					</li>
					<li>
						<a className="text-accent-text underline underline-offset-4" href="/dashboard/settings/ai">
							Manage AI providers
						</a>{" "}
						or remove a saved key at any time.
					</li>
					<li>Run your own copy with the self-hosting guide if you want full control of the server and backups.</li>
				</ul>
				<p className={body}>
					Questions about an instance you do not run? Contact the person or organisation that hosts it. For this
					project, use the repository issue tracker.
				</p>
			</section>

			<nav aria-label="Related pages" className="flex flex-wrap gap-3 border-t border-line pt-6 text-sm">
				<a className="text-accent-text underline underline-offset-4" href="/self-hosting">
					Self-hosting guide
				</a>
				<a className="text-accent-text underline underline-offset-4" href="/arabic-resume">
					Arabic and RTL resumes
				</a>
				<a className="text-accent-text underline underline-offset-4" href="/resume-templates">
					Resume templates
				</a>
			</nav>
		</main>
	);
}
