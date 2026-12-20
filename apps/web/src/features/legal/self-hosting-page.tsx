const section = "flex flex-col gap-3";
const heading = "font-display text-[clamp(24px,3vw,34px)] leading-tight text-ink";
const body = "text-[15px]/6 text-ink-2";
const list = "flex list-disc flex-col gap-1.5 ps-5 text-[15px]/6 text-ink-2";
const pad = "mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-16 sm:px-8";
const code = "overflow-x-auto rounded-lg border border-line bg-sunken p-4 font-mono text-[13px]/6 text-ink";

/**
 * Public self-hosting guide page. Mirrors the commands in compose.yml and .env.example, with no paid service required.
 */
export function SelfHostingPage() {
	return (
		<main id="main-content" className={pad}>
			<header className="flex flex-col gap-3">
				<p className="font-mono text-xs tracking-wide text-ink-3 uppercase">CVForge · Self-hosting</p>
				<h1 className="font-display text-[clamp(34px,5vw,52px)] leading-[1.05] text-ink">
					Run CVForge on your own server.
				</h1>
				<p className="max-w-2xl text-[17px]/7 text-ink-2">
					CVForge is open source under the MIT license. A single Docker Compose stack gives you accounts, the resume
					editor, PDF and Word exports, public sharing links and uploads. No paid API is needed; email, AI and web
					search are optional.
				</p>
			</header>

			<section className={section} aria-labelledby="selfhost-quickstart">
				<h2 id="selfhost-quickstart" className={heading}>
					Quick start with Docker Compose
				</h2>
				<p className={body}>
					You need Docker with the Compose plugin. The stack includes PostgreSQL, Redis and SeaweedFS storage.
				</p>
				<pre className={code}>
					<code>{`git clone https://github.com/J0L30/CVForge.git
cd CVForge
cp .env.example .env

# Generate two independent secrets and paste them into .env
openssl rand -hex 32   # AUTH_SECRET
openssl rand -hex 32   # ENCRYPTION_SECRET

docker compose up -d --build`}</code>
				</pre>
				<p className={body}>
					Open <code className="font-mono text-[13px]">http://localhost:3000</code>. In production set{" "}
					<code className="font-mono text-[13px]">APP_URL</code> to the public HTTPS address and change the database
					password from the example value in both <code className="font-mono text-[13px]">postgres</code> and{" "}
					<code className="font-mono text-[13px]">DATABASE_URL</code>. CVForge refuses to start in production with the
					example secrets.
				</p>
			</section>

			<section className={section} aria-labelledby="selfhost-config">
				<h2 id="selfhost-config" className={heading}>
					Required and optional settings
				</h2>
				<ul className={list}>
					<li>
						<strong>Required:</strong> <code className="font-mono text-[13px]">APP_URL</code>,{" "}
						<code className="font-mono text-[13px]">AUTH_SECRET</code> and{" "}
						<code className="font-mono text-[13px]">DATABASE_URL</code>.
					</li>
					<li>
						<strong>AI keys:</strong> <code className="font-mono text-[13px]">ENCRYPTION_SECRET</code> is needed only
						for personal AI providers and saved assistant data. Without it, the editor, imports, exports and sharing
						still work.
					</li>
					<li>
						<strong>Storage:</strong> keep the bundled SeaweedFS bucket, or set{" "}
						<code className="font-mono text-[13px]">STORAGE_BACKEND=local</code> and mount{" "}
						<code className="font-mono text-[13px]">LOCAL_STORAGE_PATH</code> to a persistent volume.
					</li>
					<li>
						<strong>Email (optional):</strong> set <code className="font-mono text-[13px]">SMTP_HOST</code>,{" "}
						<code className="font-mono text-[13px]">SMTP_FROM</code> and credentials for verification and password reset
						mail. Without SMTP, no email is sent.
					</li>
					<li>
						<strong>Redis (optional):</strong> used for shared rate limits and resumable assistant replies across
						several app instances.
					</li>
					<li>
						<strong>Accounts:</strong> set <code className="font-mono text-[13px]">FLAG_DISABLE_SIGNUPS=true</code> to
						close public registration on a private instance. Configure{" "}
						<code className="font-mono text-[13px]">TRUSTED_PROXIES</code> when a reverse proxy sits in front of the
						server so rate limits see real client addresses.
					</li>
				</ul>
			</section>

			<section className={section} aria-labelledby="selfhost-safe">
				<h2 id="selfhost-safe" className={heading}>
					Operating safely
				</h2>
				<ul className={list}>
					<li>Keep secrets in .env or your secret manager. Never commit .env; it is ignored by git.</li>
					<li>Put the app behind an HTTPS reverse proxy. Sign-in cookies use Secure on HTTPS deployments.</li>
					<li>Back up both the PostgreSQL volume and upload storage before upgrades.</li>
					<li>Keep the default safety flags off unless you trust every user on the instance.</li>
					<li>
						Review the privacy and data controls page to tell your users what their export and delete options are.
					</li>
				</ul>
			</section>

			<nav aria-label="Related pages" className="flex flex-wrap gap-3 border-t border-line pt-6 text-sm">
				<a className="text-accent-text underline underline-offset-4" href="/privacy">
					Privacy and data controls
				</a>
				<a className="text-accent-text underline underline-offset-4" href="/arabic-resume">
					Arabic and RTL resumes
				</a>
				<a
					className="text-accent-text underline underline-offset-4"
					href="https://docs.rxresu.me/self-hosting/environment-variables"
				>
					Full environment reference
				</a>
			</nav>
		</main>
	);
}
