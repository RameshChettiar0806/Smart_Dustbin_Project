// Placeholder script file — no client-side simulation active.
// You can re-add interactivity here if you want buttons or live demos.
console.log('script.js loaded');

// Documents upload preview (accepts .pdf and .docx)
document.addEventListener('DOMContentLoaded', () => {
	// If you are using relative links for Poster and Report, try to verify their existence
	const docs = [
		{ id: 'posterLink', path: 'documents/poster.pdf' },
		{ id: 'reportLink', path: 'documents/report.docx' }
	];

		// track blob URLs to revoke when replaced
		const blobUrls = { poster: null, report: null };

		// utility to attach a local File to a link
		function attachLocalFile(inputId, linkId, key) {
			const input = document.getElementById(inputId);
			const link = document.getElementById(linkId);
			if (!input || !link) return;
			input.addEventListener('change', (e) => {
				const f = e.target.files && e.target.files[0];
				if (!f) return;
				// revoke previous blob URL
				if (blobUrls[key]) {
					URL.revokeObjectURL(blobUrls[key]);
					blobUrls[key] = null;
				}
				const url = URL.createObjectURL(f);
				blobUrls[key] = url;
				link.href = url;
				link.textContent = 'Open (Local)';
				link.classList.remove('missing');
				link.setAttribute('data-local', 'true');
			});
		}

		// wire choose buttons to inputs
		const choosePosterBtn = document.getElementById('choosePoster');
		const posterInput = document.getElementById('posterFileInput');
		if (choosePosterBtn && posterInput) {
			choosePosterBtn.addEventListener('click', () => posterInput.click());
			attachLocalFile('posterFileInput', 'posterLink', 'poster');
		}

		const chooseReportBtn = document.getElementById('chooseReport');
		const reportInput = document.getElementById('reportFileInput');
		if (chooseReportBtn && reportInput) {
			chooseReportBtn.addEventListener('click', () => reportInput.click());
			attachLocalFile('reportFileInput', 'reportLink', 'report');
		}

		// also run existence check for remote/relative links (best-effort)
		docs.forEach(d => {
			const el = document.getElementById(d.id);
			if (!el) return;
			el.href = d.path;
			fetch(d.path, { method: 'HEAD' }).then(res => {
				if (!res.ok) {
					el.textContent = 'Not found';
					el.classList.add('missing');
					el.removeAttribute('href');
				}
			}).catch(() => {
				el.title = 'Could not verify file. If you opened the file directly (file://), this check may not be available. Ensure the relative path is correct.';
			});
		});
});
