# Research and development pages

The research pages use the website’s shared layout, language switcher and CTA button. The three technical units share a page template. Post-Quantum Security uses the template with an academic collaborations section and is presented as a cross-disciplinary research program.

## Routes

| Page | Route |
| --- | --- |
| Research and development | `/rd` |
| Funding | `/funding` |
| Security & Testing | `/rd/security-testing` |
| Protocol & Infrastructure | `/rd/protocol-infrastructure` |
| Network & Privacy | `/rd/network-privacy` |
| Post-Quantum Security | `/rd/post-quantum` |
| Open Research Call | `/rd/open-research-call` |

The existing fellowship and grant program routes remain available. The Funding fellowship CTA reuses the program’s Contact destination. The grants CTA goes to the Grants Program, which has its own Contact CTA. The research scholarships CTA goes to the Open Research Call.

## Editing content

- Edit `src/content/research.ts` for unit slugs, selected project IDs, project URLs, institutions and research ideas. Update corresponding entries under `research` in both files in `src/i18n/locales/`.
- To add an idea, give it a unique, stable, URL-safe ID and an existing area. Add its localized `title` and `question` under `research.ideas.<id>`. The ID is also used by share links and the application topic picker. Set `detail: true` when both `approach` and `contribution` are available in both languages. Use optional `tags` to add search keywords and optional `references` for verified links with translation keys for their labels.
- To add a project, add its ID to the corresponding unit and define `type`, `title` and `desc` in both locales. Add its verified URL to `projectLinks` when available. Use `selectedWork` to choose which projects also appear on the landing page.
- To update a unit’s priorities, edit its four focus entries in both locales. Unit pages use `ResearchPages.tsx` for the shared layout. If a route changes, update the corresponding route directory, metadata, sitemap and any external links.
- To add an academic collaboration, add an institution ID to `institutions` and fill in its title and description in both locales. The current shared country label is Brazil. Use a per-institution country field before adding institutions based elsewhere.

## Application preview and production integration

The source mockups show a form and an inline next-step preview. The implementation validates the university and research question, supports preselected ideas and keeps inputs in memory for the lifetime of the open dialog. The form has no network submission, persistence or success receipt.

To accept real applications, Vinteum needs to confirm the approved submission destination, eligibility and proposal requirements, who can access the data, and the retention period. Integrate the approved platform or add a server-side submission handler with input validation, spam protection and rate limiting. Return success only after the destination confirms receipt. Keep applicant data out of analytics and application logs. Review the public application copy when real submissions become available.

## Dependencies and design differences

- The contributor directory is in [PR #10](https://github.com/vinteumorg/vinteum-site/pull/10). Set `PEOPLE_DIRECTORY_AVAILABLE=1` at build time once `/people` is included. Until then, People links go to the team section at `/about#team`.
- The supplied mockups contain raster artwork. The research grid, horizon and arc were recreated as SVGs, and the relationship diagram uses HTML and CSS. The existing site header and footer provide the current shared content.
- Selected work links use verified Bitcoin Core IPC, Floresta, BitcoinFuzz and mutation-testing repositories. The mutation-testing card links to the repository because a dashboard URL was unavailable. The research call links to Contact for ideas from experienced developers while a dedicated GitHub intake link is unavailable.
- The supplied design shows expanded scientific methods and contribution details for one research idea. The remaining ideas display their supplied research questions and allow applicants to choose the topic. Additional scientific details can be added to the data as approved.
