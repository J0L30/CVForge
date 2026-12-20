const section = "flex flex-col gap-3";
const heading = "font-display text-[clamp(24px,3vw,34px)] leading-tight text-ink";
const list = "flex list-disc flex-col gap-1.5 ps-5 text-[15px]/6 text-ink-2";
const pad = "mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-16 sm:px-8";

const arabicSteps: { title: string; text: string }[] = [
	{
		title: "اختر اللغة العربية",
		text: "من قائمة اللغة في أعلى الصفحة، اختر العربية. تتحول الواجهة كلها إلى اتجاه من اليمين إلى اليسار.",
	},
	{
		title: "اكتب سيرتك الذاتية",
		text: "أضف خبراتك وتعليمك ومهاراتك بالنص العربي. التحرير المباشر والحفظ التلقائي يعملان كما هما.",
	},
	{ title: "اختر قالباً مناسباً", text: "تدعم القوالب النصوص العربية وتعيد ترتيب الأعمدة تلقائياً للاتجاه الصحيح." },
	{ title: "صدّر PDF أو Word", text: "تصدير PDF يستخدم خطوط Noto العربية تلقائياً، دون حاجة إلى أي خدمة مدفوعة." },
];

/**
 * Bilingual Arabic and RTL resume page. Arabic content is marked with `lang="ar"` and `dir="rtl"` so it renders
 * right-to-left even when the rest of the interface is in another language.
 */
export function ArabicResumePage() {
	return (
		<main id="main-content" className={pad}>
			<header className="flex flex-col gap-3">
				<p className="font-mono text-xs tracking-wide text-ink-3 uppercase">CVForge · العربية</p>
				<h1 className="font-display text-[clamp(34px,5vw,52px)] leading-[1.05] text-ink">
					Arabic resumes with right-to-left layout.
				</h1>
				<p className="max-w-2xl text-[17px]/7 text-ink-2">
					Build an Arabic CV in the full right-to-left interface, or mix Arabic and Latin text in one resume. The
					editor, templates and PDF export support RTL without a paid API or a separate tool.
				</p>
			</header>

			<section
				lang="ar"
				dir="rtl"
				className="flex flex-col gap-4 rounded-xl border border-line bg-sunken p-6 text-start"
				aria-labelledby="arabic-intro"
			>
				<h2 id="arabic-intro" className={heading}>
					سيرة ذاتية عربية بتنسيق من اليمين إلى اليسار
				</h2>
				<p className="text-[16px]/7 text-ink-2">
					يوفّر CVForge واجهة عربية كاملة ودعماً حقيقياً لاتجاه الكتابة من اليمين إلى اليسار في المحرر والقوالب وملفات PDF.
					اكتب سيرتك بالعربية، وشاركها برابط عام أو حمّلها بصيغة PDF أو Word، مجاناً وبدون إعلانات.
				</p>
				<p className="text-[15px]/6 text-ink-2">
					اختر «العربية» من قائمة اللغة في الأعلى لتبدأ. يمكنك أيضاً كتابة نص عربي داخل واجهة بلغة أخرى.
				</p>
			</section>

			<section className={section} aria-labelledby="arabic-steps">
				<h2 id="arabic-steps" className={heading}>
					How it works
				</h2>
				<ol className="flex flex-col gap-4">
					{arabicSteps.map((step, index) => (
						<li key={step.title} lang="ar" dir="rtl" className="flex gap-3 text-start">
							<span className="font-mono text-sm text-ink-3">0{index + 1}</span>
							<div className="flex flex-col gap-1">
								<h3 className="text-[15px]/6 font-semibold text-ink">{step.title}</h3>
								<p className="text-[14px]/6 text-ink-2">{step.text}</p>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section className={section} aria-labelledby="arabic-details">
				<h2 id="arabic-details" className={heading}>
					What is included
				</h2>
				<ul className={list}>
					<li>Arabic interface translation, with the whole app laid out right-to-left when Arabic is selected.</li>
					<li>Direction-aware templates: columns, headings and alignment flip for right-to-left resumes.</li>
					<li>Automatic Arabic font fallback in exported PDFs, so letters join correctly.</li>
					<li>One-click exports to PDF, Word (DOCX), Markdown and JSON, with no paid service.</li>
					<li>Optional password-protected sharing links, useful when sending a CV to employers.</li>
				</ul>
			</section>

			<nav aria-label="Actions" className="flex flex-wrap gap-4 border-t border-line pt-6 text-sm">
				<a
					className="inline-flex h-10 items-center rounded-lg bg-accent px-4 font-medium text-on-accent"
					href="/auth/register"
				>
					Start an Arabic resume
				</a>
				<a
					className="inline-flex h-10 items-center text-accent-text underline underline-offset-4"
					href="/resume-templates"
				>
					Browse templates
				</a>
				<a className="inline-flex h-10 items-center text-accent-text underline underline-offset-4" href="/privacy">
					Privacy and data controls
				</a>
			</nav>
		</main>
	);
}
