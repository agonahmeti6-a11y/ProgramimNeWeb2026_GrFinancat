# Mëso financat personale

Projekt përfundimtar për lëndën Programimi në Web 2026. Faqja shpjegon buxhetin, kursimin dhe interesin me shembuj, një kuiz dhe një formular demonstrues për planifikim financiar.

**Autorët**

Agon Ahmeti dhe Arigon Ahmeti

## Hapja e projektit

Shkarko ose klono [repository-n e projektit](https://github.com/agonahmeti6-a11y/ProgramimNeWeb2026_GrFinancat) dhe hap `index.html` në shfletues. Nga menuja kalon te **Ballina**, **Mëso** dhe **Planifikimi**. Mund ta hapësh edhe me Live Server në VS Code. Projekti përdor HTML, CSS dhe JavaScript dhe hapet pa instalim bibliotekash.

## Funksionet JavaScript

- **Kërkimi** filtron gjashtë kartelat sipas titullit, pa dalluar shkronjat e mëdha nga të voglat. Kur s’ka përputhje, shfaq një njoftim. Butoni *Pastro kërkimin* rikthen kartelat dhe fokusin te fusha e kërkimit.
- **Formulari** kontrollon fushat e detyrueshme, emailin dhe shumën me HTML. JavaScript-i kontrollon gjithashtu që emri të ketë të paktën tre karaktere pasi hiqen hapësirat në skaje. Për të dhëna të vlefshme shfaq një përmbledhje demonstrimi pa i dërguar në server.
- **Kuizi** kontrollon përgjigjet e pesë pyetjeve, llogarit rezultatin dhe mundëson rifillimin.

## Ndarja e punës

| Autori | Kontributi individual | Commit-i |
|---|---|---|
| Agon Ahmeti (`agonahmeti6-a11y`) | Ndryshoi manualisht njoftimin kur kërkimi në faqen Mëso nuk gjen kartela. | [`a95ac30179ff983cac2e4c0f7e748965f4d64180`](https://github.com/agonahmeti6-a11y/ProgramimNeWeb2026_GrFinancat/commit/a95ac30179ff983cac2e4c0f7e748965f4d64180) |
| Arigon Ahmeti (`arigonahmeti`) | Ndryshoi manualisht mesazhin e validimit për emrat me më pak se tre karaktere në faqen Planifikimi. | [`c491c523a971e0e9e55d7bde1d6603833a02abe5`](https://github.com/agonahmeti6-a11y/ProgramimNeWeb2026_GrFinancat/commit/c491c523a971e0e9e55d7bde1d6603833a02abe5) |

Të dy studentët publikuan kontributet e tyre në të njëjtin repository nga llogaritë përkatëse.

## Burimet dhe përdorimi i AI-së

- ChatGPT ndihmoi në hartimin fillestar të HTML-së, CSS-së, JavaScript-it, teksteve edukative, shembujve dhe dokumentimit, si edhe në krijimin e ilustrimeve origjinale `images/financat.svg` dhe `images/kursimi.svg`. Grupi mund t’i përdorë dhe t’i përshtatë këto ilustrime. [Commit-i fillestar `ae8488133c493d380c8db30f793100f28dad89ef`](https://github.com/agonahmeti6-a11y/ProgramimNeWeb2026_GrFinancat/commit/ae8488133c493d380c8db30f793100f28dad89ef)
- Ridizajnimi u bazua në modelin *FinancaPersonale Website UI Mockup.png* të dhënë në kërkesë. Ilustrimet `images/ballina.webp`, `images/edukimi.webp`, `images/meso.webp` dhe `images/planifikimi.webp` u krijuan me ImageGen për projektin.
- Chatgpt ndihmoi në ridizajnimin e faqeve, vizatoi `images/marka.svg` dhe `images/ikona-*.svg`, korrigjoi njoftimet, fokusin e kërkimit dhe aksesueshmërinë e formularit, si dhe ekzekutoi testet e automatizuara. Ndryshimet manuale të studentëve janë në tabelën e kontributeve. Rezultate testimi nga studentët nuk janë raportuar.

## Testimi

Në auditimin për dorëzim, të tetë testet e automatizuara kaluan në Chrome 159.0.8154.59 në Windows, në **360 px dhe 1000 px**, si me hapje nga disku (`file://`), ashtu edhe me HTTP lokal. Në të katër kombinimet u regjistruan **0 gabime JavaScript**. Testet përdorën të dhëna fiktive.

| Nr. | Hapat | Rezultati i pritur | Rezultati i vëzhguar |
|---|---|---|---|
| 1 | Hap të tri faqet dhe ndiq lidhjet e menuve, logon dhe dy butonat në ballinë. Kontrollo imazhet në ballinë dhe përmbajtjen në Mëso. | Lidhjet punojnë, imazhet kanë `alt` dhe Mëso ka gjashtë kartela e katër këshilla. | Punuan 9/9 lidhjet lart, 9/9 poshtë, logoja dhe të dy butonat. U ngarkuan dy imazhe me `alt` dhe u gjetën gjashtë kartela e katër këshilla. |
| 2 | Në të tri faqet, krahaso `scrollWidth` me `clientWidth` në 360 px dhe 1000 px. Kontrollo imazhet dhe lëviz me Tab. | Pa lëvizje horizontale, mbivendosje ose prerje. Kartelat kalojnë nga një në tri kolona dhe fokusi është i dukshëm. | Të gjashta kombinimet faqe–gjerësi kaluan. Kartelat kishin një dhe tri kolona. Konturi i fokusit ishte 3 px. |
| 3 | Kërko `INTERESI`, `  iNtErEsI  `, `PËRBËRË` dhe `kursimi`. | Përkatësisht 2, 2, 1 dhe 1 kartela. | U shfaqën të dyja kartelat e interesit në dy kërkimet e para, pastaj vetëm *Interesi i përbërë* dhe vetëm *Kursimi*. |
| 4 | Kërko `xyz`, pastaj `kursimi`. Kërko sërish `xyz`, pastro kërkimin dhe provo vetëm hapësira. | Njoftimi shfaqet pa përputhje dhe hiqet kur ka rezultat. Pastrimi kthen fokusin dhe gjashtë kartelat. | `xyz` shfaqi “Nuk u gjet asnjë koncept financiar. Provo një fjalë tjetër.” dhe zero kartela. `kursimi` hoqi njoftimin. Pastrimi riktheu fokusin dhe gjashtë kartelat. Vetëm hapësirat shfaqën gjashtë kartela. |
| 5 | Përdor emailin `test@example.com`, objektivin *Studimet* dhe shumën `120`. Provo si emër `A`, `A` me hapësira përreth dhe vetëm hapësira. Me të dhënat e tjera të vlefshme, provo veçmas emër ose email bosh, email `test` ose `test@@example.com`, objektiv bosh dhe shumë `0`, `-1`, `0.011` ose bosh. | JavaScript-i shfaq gabimin për emrin e shkurtër. HTML-ja bllokon fushat boshe dhe të pavlefshme. | Në tri provat e emrit u shfaq “Shkruaj emrin dhe mbiemrin me të paktën 3 karaktere.” Shfletuesi bllokoi nëntë rastet e tjera, fokusoi fushën përkatëse dhe shfaqi mesazhin e validimit. |
| 6 | Me `Arta Test`, `test@example.com` dhe *Studimet*, shfaq planin me `120`, pastaj me `0.01`. Kontrollo rrjetin dhe URL-në. | Përmbledhje me `120.00 €` dhe `0.01 €`, pa dërgim ose ringarkim. | Përmbledhja shfaqi emrin, emailin, objektivin dhe të dyja shumat. URL-ja dhe dokumenti mbetën të njëjtë. Pati 0 kërkesa rrjeti. |
| 7 | Shfaq rezultatin e kuizit bosh, pastaj me vetëm pyetjen e parë të plotësuar. | Në të dyja rastet kërkohen të gjitha përgjigjet. | Në të dyja rastet u shfaq “Përgjigju të gjitha pyetjeve para se të shikosh rezultatin.” |
| 8 | Provo `A, B, C, A, B`, pastaj ndrysho përgjigjen e parë në `B`. Rifillo, provo dorëzim bosh dhe më pas `B, A, A, B, A`. | Rezultatet 5/5, 4/5 dhe 0/5. Rifillimi pastron zgjedhjet dhe rezultatin. | U verifikuan 5/5, 4/5 dhe 0/5. Rifillimi la zero zgjedhje dhe rezultat bosh. Dorëzimi bosh pas rifillimit shfaqi gabimin. |

Në ritestimet e mëparshme në të dyja gjerësitë kaluan të tetë testet pas përmirësimeve të aksesueshmërisë, testet 3, 4, 7 dhe 8 pas ndryshimit të kërkimit dhe testet 2, 5 dhe 6 pas ndryshimit të formularit.

Me skriptin të bllokuar, klikimi dhe Enter nuk e ringarkuan faqen dhe nuk shtuan të dhëna në URL. U verifikuan tri zonat me rolin `status`, lidhja e fushës së emrit me gabimin dhe heqja e gjendjes së gabimit pas korrigjimit. `node --check js/script.js` kaloi. Aksesueshmëria u kontrollua me tastierë dhe në pemën e aksesueshmërisë së Chrome. Lexuesi i ekranit nuk u testua.

## Dorëzimi

Në Classroom dorëzohen emrat e autorëve, linku i [repository-t publik](https://github.com/agonahmeti6-a11y/ProgramimNeWeb2026_GrFinancat) dhe linku i commit-it përfundimtar deri më **22.12.2026**. Nëse dorëzimi është individual, të dy përdorin të njëjtin link. Prezantimi zhvillohet më **29.12.2026, ora 17:00, në Lab V**.
