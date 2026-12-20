# Mëso financat personale

Projekt përfundimtar për lëndën Programimi në Web 2026. Qëllimi është të shpjegojë buxhetin, kursimin dhe interesin me shembuj të thjeshtë, kuiz dhe planifikim demonstrues.

## Autorët

- Studenti 1: Agon Ahmeti
- Studenti 2: Arigon Ahmeti

## Si hapet projekti

1. Shkarko dhe çkompreso projektin.
2. Në VS Code përdor File > Open Folder dhe zgjidh folderin e projektit.
3. Hap `index.html` në shfletues (ose përdor Live Server në VS Code, nëse është instaluar).
4. Përdor menunë për të kaluar ndërmjet tri faqeve.

Nuk nevojiten databazë, backend, API, login apo instalim i bibliotekave. Formulari është vetëm demonstrues.

## Ridizajnimi

- **Ballina** vendos hyrjen dhe dy lidhjet pranë ilustrimit të kursimeve. Poshtë janë tri kartelat hyrëse, paneli i edukimit financiar dhe përmbledhja e përmbajtjes.
- **Mëso** paraqet këshillat pranë kërkimit dhe gjashtë kartelave, me panelin e kuizit poshtë. Përshkrimet, shembujt dhe pyetjet mbeten të plota.
- **Planifikimi** vendos formularin me katër fusha pranë këshillave. Ilustrimi i objektivit shfaqet në hyrje. Formulari vazhdon të shfaqë vetëm një përmbledhje demonstrimi.

Të tri faqet përdorin të njëjtën menu të bardhë, butona të gjelbër, tituj Georgia dhe kartela me hije të lehta. Paraqitja kalon në një kolonë në 360 px. Ridizajnimi fillestar preku HTML-në, CSS-në dhe imazhet lokale.

## Tri funksionet JavaScript

- **Kërkimi** shfaq kartelat që e përmbajnë tekstin në titull, pa dalluar shkronjat e mëdha nga të voglat. Kur s’ka përputhje, shfaq një njoftim. Butoni pastron kërkimin, rikthen të gjitha kartelat dhe kthen fokusin te fusha e kërkimit.
- **Formulari** përdor atributet HTML për të kontrolluar fushat e detyrueshme, formatin e emailit dhe shumën. JavaScript-i përdor `preventDefault()` për të ndalur dërgimin dhe kontrollon që emri të ketë të paktën tre karaktere pas `trim()`. Për një emër tepër të shkurtër, fusha shënohet si e pavlefshme dhe lidhet me mesazhin e gabimit. Kur përdoruesi ndryshon të dhënat, shenja dhe mesazhi i gabimit pastrohen. Kur të dhënat janë të vlefshme, shfaqet një përmbledhje demonstrimi.
- **Kuizi** kontrollon nëse të pesë pyetjet kanë përgjigje, krahason përgjigjet me listën e saktë, llogarit pikët dhe mundëson rifillimin.

## Ndarja e punës

| Anëtari | Pjesa e realizuar | Commit-et (SHA) |
|---|---|---|
| Agon Ahmeti | Ndryshoi manualisht tekstin e njoftimit që shfaqet kur kërkimi në faqen Mëso nuk gjen kartela. | `a95ac30179ff983cac2e4c0f7e748965f4d64180` |
| Arigon Ahmeti | Ndryshoi manualisht mesazhin e validimit për emrat me më pak se tre karaktere në faqen Planifikimi. | `c491c523a971e0e9e55d7bde1d6603833a02abe5` |
| Të dy | Publikuan kontributet individuale në të njëjtin repo nga llogaritë përkatëse. | Dy commit-et e shënuara më sipër |

## Burimet dhe deklarimi i AI-së

- `images/financat.svg` dhe `images/kursimi.svg`: ilustrime SVG origjinale të krijuara me ndihmën e ChatGPT posaçërisht për këtë projekt; nuk janë kopjuar nga faqe të tjera. Grupit i lejohet t'i përdorë dhe përshtatë në projekt.
- Burimi pamor i ridizajnimit është modeli “FinancaPersonale Website UI Mockup.png” i dhënë në kërkesë. `images/ballina.webp`, `images/edukimi.webp`, `images/meso.webp` dhe `images/planifikimi.webp` u krijuan me ImageGen për këtë projekt. Prompti kërkoi katër skena transparente në jeshile, mente dhe ar, me tabletë e arkë kursimi, libra e diplomim, libra e bimë dhe objektiv me monedha. Ilustrimet u eksportuan si skedarë lokalë WebP. `images/marka.svg` dhe `images/ikona-*.svg` janë vizatuar nga Codex për ridizajnimin.
- Tekstet edukative dhe shembujt numerikë janë hartuar për projektin me ndihmën e ChatGPT; nuk janë kopjuar nga një material i jashtëm. Shembujt janë ilustrues dhe nuk përbëjnë këshillë financiare individuale.
- AI: ChatGPT është përdorur për versionin fillestar të HTML-së, CSS-së, JavaScript-it, përmbajtjes, ilustrimeve dhe dokumentimit. Nuk përdoren biblioteka të jashtme. Studentët duhet ta shqyrtojnë kodin, ta kuptojnë, ta modifikojnë sipas nevojës dhe t'i regjistrojnë më poshtë verifikimet dhe ndryshimet e tyre reale. Mos e paraqitni punën e gjeneruar nga AI si kontribut të pavarur.
- Codex ka bërë auditimin, ka shtuar listën në faqen Mëso, ka korrigjuar ikonën e skedës, njoftimet dhe sjelljen e formularit kur nuk ngarkohet JavaScript-i. Codex ekzekutoi testet e versionit para ridizajnimit dhe përditësoi HTML-në, CSS-në, asetet dhe dokumentimin për ridizajnimin. Codex riekzekutoi dhe dokumentoi testet e mëposhtme.
- Versioni fillestar i asistuar nga AI u publikua në commit-in `ae8488133c493d380c8db30f793100f28dad89ef`.
- Me kërkesë të grupit, Codex implementoi dhe testoi kthimin e fokusit te kërkimi dhe lidhjen e fushës së emrit me mesazhin e gabimit. Puna dhe testet e këtij përditësimi i kreu Codex.
- Në përditësimin e njoftimit të kërkimit, Agoni ndryshoi tekstin me dorë. Codex verifikoi ndryshimin dhe dokumentoi testet. Agoni nuk raportoi rezultate testimi për këtë ndryshim.
- Në përditësimin e formularit, Arigoni ndryshoi me dorë udhëzimin që shfaqet kur emri është tepër i shkurtër. Codex verifikoi ndryshimin dhe dokumentoi testet. Arigoni nuk raportoi rezultate testimi për këtë ndryshim.
- Për versionin e dorëzimit, Codex korrigjoi drejtshkrimin e njoftimit të kërkimit, verifikoi SHA-të dhe atribuimin e commit-eve individuale, plotësoi tabelën e kontributeve dhe përsëriti testet e shfletuesit.

## Tetë testet e projektit

Tabela pasqyron rezultatet e auditimit për dorëzim, të kryer nga Codex në Windows me Chrome 159.0.8154.59 dhe Chrome DevTools. Të tetë testet kaluan në 360 px dhe 1000 px, me hapje nga disku (`file://`) dhe me HTTP lokal. Konsola regjistroi zero gabime JavaScript në të katër kombinimet. Testet përdorën të dhëna fiktive.

| Nr. | Hapat | Rezultati i pritur | Rezultati real | Statusi |
|---|---|---|---|---|
| 1 | Hap të tri faqet dhe kliko secilën lidhje në menunë lart dhe në fund të faqes. Në ballinë kontrollo dy imazhet dhe dy butonat lidhës. Nga Planifikimi, kliko logon. Në Mëso kontrollo kartelat dhe listën. | Lidhjet hapin faqet përkatëse. Të dy imazhet e ballinës ngarkohen dhe kanë `alt`. Faqja Mëso ka gjashtë kartela dhe katër këshilla. | Punuan 9 nga 9 lidhjet lart dhe 9 nga 9 në fund, të dy butonat dhe logoja. Të dy WebP-të e ballinës u ngarkuan dhe kishin `alt`. U gjetën gjashtë kartela dhe katër këshilla. | PASS |
| 2 | Cakto gjerësinë e dritares në 360 px dhe 1000 px. Krahaso `scrollWidth` me `clientWidth`, kontrollo kutitë dhe imazhet dhe lëviz me Tab në secilën faqe. | Pa lëvizje horizontale, mbivendosje ose prerje. Kartelat në një kolonë në 360 px dhe tri në 1000 px. Fokus i dukshëm. | Gjerësia e përmbajtjes u barazua me hapësirën e dukshme në të gjashta kombinimet faqe–gjerësi. Kartelat kishin 1 dhe 3 kolona. Pa mbivendosje ose prerje. Tab dha kontur të dukshëm prej 3 px. | PASS |
| 3 | Në Mëso kërko `INTERESI`, pastaj `  iNtErEsI  `, `PËRBËRË` dhe `kursimi`. | Dy kartelat e interesit për dy kërkimet e para. Nga një kartelë për dy të fundit. | U shfaqën të dyja kartelat e interesit, pastaj vetëm “Interesi i përbërë” dhe vetëm “Kursimi”. | PASS |
| 4 | Kërko `xyz`, pastaj `kursimi`. Kërko sërish `xyz`, kliko “Pastro kërkimin” dhe shkruaj vetëm hapësira. | Mesazhi shfaqet kur nuk ka kartela dhe hiqet kur ka përputhje. Pastrimi rikthen fokusin dhe të gjashta kartelat. Kërkimi vetëm me hapësira shfaq të gjashta kartelat. | `xyz` shfaqi zero kartela dhe mesazhin “Nuk u gjet asnjë koncept financiar. Provo një fjalë tjetër.” `kursimi` shfaqi një kartelë dhe hoqi mesazhin. Pastrimi riktheu gjashtë kartelat dhe fokusin. Vetëm hapësirat shfaqën gjashtë kartela. | PASS |
| 5 | Plotëso `A`, `test@example.com`, “Studimet” dhe `120`. Kliko “Shfaq planin”. Provo edhe `A` me hapësira përreth dhe një emër vetëm me hapësira. Provo veçmas emër bosh, email bosh, `test`, `test@@example.com`, objektiv të pazgjedhur dhe shumën `0`, `-1`, `0.011` ose bosh. | Kontrolli JavaScript shfaq mesazhin për tre karaktere. Kontrolli HTML ndalon fushat boshe dhe vlerat e pavlefshme. | Mesazhi “Shkruaj emrin dhe mbiemrin me të paktën 3 karaktere.” u shfaq në të tri provat e JavaScript-it. Në nëntë provat e tjera, shfletuesi ndaloi formularin, fokusoi fushën përkatëse dhe dha një mesazh validimi. | PASS |
| 6 | Përdor `Arta Test`, `test@example.com`, “Studimet” dhe `120`. Kliko “Shfaq planin”. Përsërite me `0.01` dhe kontrollo rrjetin, URL-në dhe ringarkimin. | Përmbledhje demonstrimi me të dhënat, `120.00 €` dhe pastaj `0.01 €`. Pa dërgim real ose ringarkim. | Përmbledhja tregoi emrin, emailin, objektivin dhe të dyja shumat e pritura. URL-ja dhe dokumenti mbetën të njëjtë. U regjistruan 0 kërkesa rrjeti nga dy dërgimet. | PASS |
| 7 | Kliko “Shiko rezultatin” pa përgjigje dhe përsërite me vetëm pyetjen e parë të plotësuar. | Në të dy rastet shfaqet kërkesa për t’iu përgjigjur të gjitha pyetjeve. | Në të dy rastet u shfaq “Përgjigju të gjitha pyetjeve para se të shikosh rezultatin.” | PASS |
| 8 | Zgjidh A, B, C, A, B dhe shfaq rezultatin. Ndrysho vetëm pyetjen 1 në B dhe shfaqe sërish. Kliko “Rifillo kuizin”. Provo ta dorëzosh bosh, pastaj provo B, A, A, B, A. Kontrollo Console gjatë testeve 1–8. | 5/5, pastaj 4/5. Rifillimi heq zgjedhjet dhe rezultatin. Pas rifillimit shfaqet gabim për kuizin bosh dhe 0/5 për të gjitha përgjigjet e gabuara. Pa gabime në Console. | U shfaqën 5/5 dhe 4/5. Rifillimi la 0 zgjedhje dhe rezultat bosh. Pas tij u verifikuan mesazhi i kuizit bosh dhe 0/5. Console regjistroi 0 gabime në të dyja mënyrat e hapjes. | PASS |

- **Kontrolle shtesë.** Me skriptin të bllokuar në Chrome, klikimi ose Enter nuk ngarkuan një faqe të re dhe nuk shtuan të dhënat e formularit në URL. Të tri zonat e njoftimeve u gjetën me rolin `status` në pemën e aksesueshmërisë para çdo ndërveprimi. `node --check js/script.js` kaloi.
- **Pamjet e verifikimit.** Gjashtë pamje të plota PNG, nga një për secilën faqe në secilën gjerësi, u ruajtën lokalisht në dosjen fqinje `Pamje FinancaPersonale`.
- **Ritestimi pas përmirësimeve.** Codex i përsëriti tetë testet në Chrome 159.0.8154.59, në 360 px dhe 1000 px, me `file://` dhe HTTP lokal. Të tetë kaluan në të katër kombinimet, me 0 gabime në Console. Codex verifikoi gjithashtu që pas pastrimit fokusi kthehet te kërkimi, fusha e emrit lidhet me mesazhin kur është e pavlefshme dhe shënimi i gabimit hiqet pas korrigjimit.
- **Verifikimi i njoftimit të kërkimit.** Codex përsëriti testet 3, 4, 7 dhe 8 në Chrome 159.0.8154.59 përmes HTTP lokal, në 360 px dhe 1000 px. Të katër kaluan në të dyja gjerësitë. Kërkimi `xyz` shfaqi tekstin e ri dhe asnjë kartelë. Kërkimi `kursimi` e hoqi njoftimin dhe pastrimi riktheu gjashtë kartelat dhe fokusin. Kuizi trajtoi përgjigjet e paplota, shfaqi 5/5, 4/5 dhe 0/5, dhe rifillimi pastroi zgjedhjet dhe rezultatin. Konsola regjistroi 0 gabime JavaScript.
- **Verifikimi i formularit të planifikimit.** Codex përsëriti testet 2, 5 dhe 6 në Chrome 159.0.8154.59 përmes HTTP lokal, në 360 px dhe 1000 px. Mesazhi “Shkruaj emrin dhe mbiemrin me të paktën 3 karaktere.” u shfaq për `A`, për të njëjtën shkronjë me hapësira rreth saj dhe për një emër vetëm me hapësira. Shfletuesi bllokoi nëntë raste me fusha boshe, email të pavlefshëm ose shumë të pavlefshme. Shumat e vlefshme `120.00 €` dhe `0.01 €` u shfaqën në përmbledhje, pa dërgim të të dhënave. Paraqitja kaloi në të dyja gjerësitë dhe konsola regjistroi 0 gabime JavaScript.
- **Kufijtë e testimit.** Kontrollet e aksesueshmërisë mbuluan tastierën dhe pemën e aksesueshmërisë së Chrome. Testimi me lexues ekrani mbetet për t’u bërë.

## Dorëzimi

Repository: `ProgramimNeWeb2026_GrFinancat`. Të dy studentët punojnë në të njëjtin repo me llogaritë e tyre dhe bëjnë commit-e reale. Në Classroom dorëzohen emrat e grupit, linku i repo-s dhe linku i commit-it final deri më 22.12.2026. Prezantimi: 29.12.2026, ora 17:00, Lab V.
