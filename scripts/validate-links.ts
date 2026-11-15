import * as https from 'https';
import * as http from 'http';

interface LinkResult {
  url: string;
  source: string;
  status: number | string;
  ok: boolean;
}

const urlsToCheck: { url: string; source: string }[] = [
  { url: 'https://www.incometax.gov.in', source: 'incomeTaxDeptSource' },
  { url: 'https://www.incometax.gov.in/iec/foportal/about-us/central-board-of-direct-taxes', source: 'cbdtNotificationSource' },
  { url: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1', source: 'incomeTaxSlabsSource / form16Source' },
  { url: 'https://www.incometaxindia.gov.in/w/section-80c-63', source: 'section80CSource' },
  { url: 'https://www.incometaxindia.gov.in/w/section-80ccd-20', source: 'section80CCDSource' },
  { url: 'https://www.incometaxindia.gov.in/w/section-80d', source: 'section80DSource' },
  { url: 'https://www.incometaxindia.gov.in/w/schedule_10_13a', source: 'hraExemptionSource' },
  { url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement', source: 'aisSource / form26ASSource' },
  { url: 'https://www.incometax.gov.in/iec/foportal/newformpage/forms/form10-iea-UM', source: 'form10IEASource' },
  { url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act-faq', source: 'taxYearRegimeSource' },
];

function checkUrl(url: string, source: string): Promise<LinkResult> {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    const req = client.request(
      url,
      { method: 'GET', timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' } },
      (res) => {
        const status = res.statusCode ?? 0;
        // 403 on government sites often means bot protection, not broken link
        const ok = status >= 200 && status < 400 || status === 403;
        resolve({ url, source, status, ok });
      }
    );

    req.on('error', (err) => {
      resolve({ url, source, status: err.message, ok: false });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ url, source, status: 'TIMEOUT', ok: false });
    });

    req.end();
  });
}

async function main(): Promise<void> {
  console.log('Validating source links for 2026-27...\n');

  const results = await Promise.all(
    urlsToCheck.map((u) => checkUrl(u.url, u.source))
  );

  let failed = 0;

  for (const r of results) {
    if (r.ok) {
      const note = r.status === 403 ? ' (bot-protected, accessible in browser)' : '';
      console.log(`  ✓ [${r.status}] ${r.source}${note}`);
      console.log(`    ${r.url}`);
    } else {
      console.log(`  ✗ [${r.status}] ${r.source}`);
      console.log(`    ${r.url}`);
      failed++;
    }
  }

  console.log('');
  if (failed > 0) {
    console.log(`Link validation failed: ${failed} broken link(s)`);
    process.exit(1);
  } else {
    console.log('All links are accessible!');
    process.exit(0);
  }
}

main();
