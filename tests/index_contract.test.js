"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const effectSpec = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "effect_spec.json"), "utf8"));

test("shield packs explain twelve cards without exposing the hidden nine", () => {
  const { generatePacks } = require("../pack_generator.js");
  const pool = Array.from({ length: 180 }, (_, no) => ({ no, return: no < 15 ? 0 : no < 90 ? 1 : 2, category: "レガシー" }));
  for (const seed of [1, 19, 20261015]) {
    for (const pack of generatePacks(pool, seed).packs) {
      assert.equal(pack.visible.length, 3);
      assert.equal(pack.all.length, 12);
      assert.equal(pack.all.filter(card => !pack.visible.includes(card)).length, 9);
    }
  }
  const picking = html.slice(html.indexOf('v-for="(pack, i) in sb.packs"'), html.indexOf('<!-- /sp-picking-main -->'));
  assert.match(picking, /sp-pack-number-label">パック/);
  assert.match(picking, /公開 3枚/);
  assert.match(picking, /12枚入り/);
  assert.match(picking, /非公開 9枚/);
  const backs = picking.match(/<div class="sp-pack-hidden">([\s\S]*?)<\/div>/)[1];
  assert.match(backs, /v-for="n in 9"/);
  assert.match(backs, /aria-hidden="true"/);
  assert.doesNotMatch(backs, /pack\.|cardImageUrl|fullName|:title|@mouse/);
  assert.match(picking, /@click\.stop="onPickPack\(i\)"/);
  const backStyle = html.match(/\.sp-pack-back \{([^}]+)\}/)[1];
  assert.match(backStyle, /width: 12px; height: 18px;/);
  const backFile = backStyle.match(/url\('([^']+)'\)/)[1];
  assert.match(backFile, /^ui_decorations\/tsukuriyo-pack-cardback-[a-f0-9]{12}\.webp$/);
  assert.ok(fs.existsSync(path.join(__dirname, '..', backFile)));
  assert.doesNotMatch(html, /\.sp-pack-back::after/);
});

test("shield Kami choices display in numeric Kami order without changing the candidate pool", () => {
  const body = html.match(/sbKamiCandidatesOrdered\(\) \{([\s\S]*?)\n    \},/)[1];
  const ordered = new Function(body);
  const candidates = ['010', '002', '009', '001', '003', '007', '005', '006', '004', '008'].map(no => ({ no }));
  const before = candidates.slice();
  assert.deepEqual(ordered.call({ sb: { kamiCandidates: candidates } }).map(k => k.no), ['001', '002', '003', '004', '005', '006', '007', '008', '009', '010']);
  assert.deepEqual(candidates, before);
  assert.match(html, /v-for="kami in sbKamiCandidatesOrdered"/);
});

test("inline application scripts are valid JavaScript", () => {
  const scripts = Array.from(html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi));
  assert.ok(scripts.length > 0);
  for (const match of scripts) assert.doesNotThrow(() => new Function(match[1]));
});

test("Firebase Auth loads before application modules", () => {
  const authAt = html.indexOf("firebase-auth-compat.js");
  const appAt = html.indexOf('<script src="firebase.js"></script>');
  assert.ok(authAt > 0);
  assert.ok(appAt > authAt);
});

test("structure deck administration requires an admin claim and keeps a built-in fallback", () => {
  assert.match(html, /firebaseCurrentUserIsAdmin/);
  assert.match(html, /firebaseAdminChecked/);
  assert.match(html, /閲覧専用です（編集にはFirebase管理者権限が必要です）/);
  assert.match(html, /CB_STRUCTURE_DECK_SEED_DEFAULTS\.map/);
});

test("shared build version loads before Firebase and the application", () => {
  const versionAt = html.indexOf('<script src="version.js"></script>');
  const firebaseAt = html.indexOf('<script src="firebase.js"></script>');
  assert.ok(versionAt > 0 && firebaseAt > versionAt);
});

test("Netlify revalidates entry points and mutable scripts", () => {
  const headers = fs.readFileSync(path.join(__dirname, "..", "_headers"), "utf8");
  assert.match(headers, /\/index\.html[\s\S]*no-cache, no-store, must-revalidate/);
  assert.match(headers, /\/version\.js[\s\S]*no-cache, no-store, must-revalidate/);
  assert.match(headers, /\/\*\.js[\s\S]*no-cache, must-revalidate/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  // 開発ダッシュボードが同じサイトのページを枠に表示するため SAMEORIGIN（ほかのサイトからの埋め込みは引き続き禁止）
  assert.match(headers, /X-Frame-Options: SAMEORIGIN/);
  assert.match(headers, /Permissions-Policy: camera=\(\), microphone=\(\), geolocation=\(\)/);
});

test("online battle contract includes reconnect, version, hash and operation log", () => {
  assert.match(html, /BUILD_VERSION: TSUKURIYO_BUILD_VERSION/);
  assert.match(html, /_saveBattleReconnectSnapshot\(\)/);
  assert.match(html, /protocolVersion|\/protocol/);
  assert.match(html, /stateHash/);
  assert.match(html, /operationLog/);
  assert.match(html, /callFirebaseFunction\('publishBattleState'/);
  assert.match(html, /spectatorAccess/);
  assert.doesNotMatch(html, /const includeHand = n\.table === 'test'/);
  assert.match(html, /_battleSerializeSide\(bs\.self\)/);
  assert.match(html, /手札・山札は観戦でも枚数のみ/);
});

test("public room paging, cancellable matchmaking and effect audit are wired", () => {
  assert.match(html, /fetchPublicRoomsPage/);
  assert.match(html, /LoadMorePublic/);
  assert.match(html, /beginMatchmaking/);
  assert.match(html, /CancelMatch/);
  assert.match(html, /buildEffectCoverageAudit/);
  assert.match(html, /downloadEffectCoverageAudit/);
});

test("online timeout and disconnect grace constants are present", () => {
  assert.match(html, /BATTLE_ONLINE_TURN_LIMIT_SEC = 180/);
  assert.match(html, /BATTLE_DISCONNECT_GRACE_SEC = 90/);
  assert.match(html, /ServerValue\.TIMESTAMP/);
  assert.match(html, /BATTLE_REMOTE_DECISION_TIMEOUT_MS = 90 \* 1000/);
  assert.match(html, /_battleWaitForRemoteAnswer/);
  assert.match(html, /時間切れのため見送りとして処理しました/);
});

test("mobile viewport and reduced-motion support are enabled", () => {
  assert.match(html, /name="viewport"/);
  assert.match(html, /prefers-reduced-motion: reduce/);
  assert.match(html, /:focus-visible/);
});

test("four-player draft exposes return values and recommendation reasons", () => {
  assert.match(html, /class="gm-pack-return-overlay"/);
  assert.match(html, /返還値<\/span><b>\{\{ gsMyDraftDeckReturnTotal \}\}<\/b>/);
  assert.match(html, /gsDraftCardReturnValue\(card\)/);
  assert.match(html, /gsCpuScoreBreakdown\(card, ctx\)/);
  assert.match(html, /kami: 'カミ', tribe: '種族', color: '属性', curve: 'コスト', other: 'その他'/);
  assert.match(html, /class="pick-assist-reason"/);
});

test("four-player milestone cinematics are wired to shared and personal events", () => {
  for (const asset of [
    "ui_cinematics/kami-summoning-shrine-d842e6e43a24.webp",
    "ui_cinematics/bloom-lotus-closed-3379d5c7ca0c.webp",
    "ui_cinematics/bloom-lotus-open-0335f0a29407.webp",
    "ui_cinematics/dies-irae-ritual-706184ae25c0.webp",
  ]) assert.match(html, new RegExp(asset.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(html, /_gsPlayKamiCinematic\(\)/);
  assert.match(html, /_gsPlayBloomCinematic\(\)/);
  assert.match(html, /_gsPlayDiesIraeCinematic\(diesSeats\)/);
  assert.match(html, /previousPhase === 'draft'/);
  assert.match(html, /prefers-reduced-motion:reduce/);
});

test("four-player Kami choice requires reviewing effects, pick policy and creation philosophy", () => {
  const guideMatch = html.match(/const GS_KAMI_SELECTION_GUIDES = Object\.freeze\((\{[\s\S]*?\})\);\s*\/\* ={20,}/);
  assert.ok(guideMatch, "Kami selection guides were not found");
  const guides = new Function(`return (${guideMatch[1]});`)();
  assert.deepEqual(Object.keys(guides), ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
  for (const guide of Object.values(guides)) {
    assert.equal(typeof guide.cause, "string");
    assert.equal(typeof guide.vision, "string");
    assert.equal(typeof guide.world, "string");
    assert.ok(Array.isArray(guide.pick) && guide.pick.length >= 2);
  }
  assert.match(html, /class="gs-kami-info-overlay"/);
  // 候補はカードを押すとプロフィールが開き、ピック方針はピックガイドへのリンクで見る
  assert.match(html, /@click="gsOpenKamiInfo\(card\)"/);
  assert.match(html, /openPickGuideForKami\(gsKamiInfoCard\)/);
  assert.match(html, /gsKamiAcceptanceLabel\(gsKamiInfoCard\)/);
  assert.match(html, /kamiSelectionIllustrationUrl\(gsKamiInfoCard\)/);
  assert.match(html, /kami_illustrations\/selection\/\$\{String\(no\)\.padStart\(3, '0'\)\}\.webp/);
  assert.match(html, /\.gs-kami-info-card-image[^}]*aspect-ratio:\s*2\/3/);
  assert.match(html, /gsKamiVisionParts\(gsKamiInfoCard\)/);
  assert.match(html, /gsShowAdjacentKamiInfo\(-1\)/);
  assert.match(html, /gsShowAdjacentKamiInfo\(1\)/);
  assert.match(html, /gsKamiPickSubmitting \? '確定中…' : 'はい'/);
  assert.match(html, />いいえ<\/button>/);
  assert.doesNotMatch(html, /目指す創世：\{\{/);
  assert.match(html, /\.gs-kami-info-name[^}]*white-space:\s*nowrap/);
  assert.match(html, /@click="gsOpenKamiInfo\(card\)"/);
  assert.doesNotMatch(html, /@click="gsConfirmKami\(card\)"/);
  assert.match(html, /await pickKami\(this\.gs\.sessionCode, this\.gs\.seat, String\(card\.no\)\)/);
  for (let no = 1; no <= 10; no++) {
    assert.equal(fs.existsSync(path.join(__dirname, "..", "kami_illustrations", "selection", `${String(no).padStart(3, "0")}.webp`)), true);
  }
});

test("top menu preserves artwork ratios and scrolls on short screens", () => {
  assert.match(html, /\.top-menu\.top-menu-home[\s\S]*?overflow-y:\s*auto/);
  assert.match(html, /\.top-mode-grid[\s\S]*?height:\s*auto/);
  assert.match(html, /\.top-mode-card\.game \.top-mode-thumb,[\s\S]*?aspect-ratio:\s*1\s*\/\s*1/);
  assert.match(html, /\.top-mode-card\.construct \.top-mode-thumb,[\s\S]*?aspect-ratio:\s*1024\s*\/\s*536/);
  assert.match(html, /@media \(max-width:\s*1100px\)[\s\S]*?grid-template-columns:\s*1fr 1fr/);
  assert.match(html, /@media \(max-width:\s*700px\)[\s\S]*?grid-template-columns:\s*1fr/);
  assert.equal((html.match(/class="top-mode-column/g) || []).length, 3);
});

test("play manual is separated from the pick guide and contains the revised rules", () => {
  assert.match(html, /manualModalOpen: false/);
  assert.match(html, /ツクリヨ プレイガイド/);
  assert.match(html, /ui-icon-pick-guide" aria-hidden="true"><\/span><span>ピックガイド/); // TOPのボタンは金色のアイコン画像と名前を別の行に並べる
  assert.match(html, /class="top-mode-guide-btn manual"/);
  assert.match(html, /class="top-mode-guide-btn pick"/);
  assert.match(html, /10枚束 × 3回[\s\S]*?<strong>30枚<\/strong>/);
  assert.match(html, /10枚束 × 1回[\s\S]*?<strong>10枚<\/strong>/);
  assert.match(html, /5枚束 × 1回[\s\S]*?<strong>5枚<\/strong>/);
  assert.match(html, /見識を使わない返還[\s\S]*?1枚[\s\S]*?2枚[\s\S]*?2枚/);
  assert.match(html, /習合<span>見識 2<\/span>/);
  assert.match(html, /手札が9枚以上なら8枚まで捨てる/);
  assert.match(html, /理念構築戦[\s\S]*?星紡ぎ戦/);
  assert.match(html, /集めた48枚をそのままデッキ/);
  assert.match(html, /ui_decorations\/manual-battle-field-[0-9a-f]{12}\.webp/);
  // カードと画面の説明は、場所を枠で囲んで角に番号を付ける（カード9か所・画面9か所）
  assert.equal((html.match(/class="pg-box[" ]/g) || []).length, 18);
  assert.match(html, /ui_decorations\/manual-genesis-draft-[0-9a-f]{12}\.webp/);
  assert.match(html, /始めにランダムで決まり、3回で全員と1回ずつ戦う/);
  assert.match(html, /word-break:\s*auto-phrase/);
  assert.match(html, /【死角】を持たないレガシーは、このレガシーを【戦闘】の攻撃対象に選ぶことができず、【守護】により攻撃先を変更することもできません/);
  assert.match(html, /"昇華": "追加でXコストを払うと使える効果（手札以外から使ったときは使えない）"/);
  // 用語の説明はプレイガイドの表とキーワード集で同じ一覧（KEYWORD_GLOSSARY）を使う
  assert.match(html, /v-for="kw in Object\.keys\(keywordGlossary\)" :key="'pgkw' \+ kw"/);
  assert.match(html, /同時に発生した効果は、<strong>ターンプレイヤーから好きな順番<\/strong>/);
  // カミの一覧と難易度はカミ図鑑と重なるため、プレイガイドから削除した（ユーザー指定）
  assert.doesNotMatch(html, /<div class="manual-kami-difficulty">/);
  assert.match(html, /<section id="manual-shortcuts" class="pg-section">[\s\S]*?操作のショートカット/);
  assert.doesNotMatch(html, /隠密/);
});

test("both guides reveal their secret Kami only after explicit confirmation and reset on reopening", () => {
  function guideMethod(name, params = '') {
    const match = html.match(new RegExp('    ' + name + '\\([^\\n]*\\) \\{([\\s\\S]*?)\\r?\\n    \\},'));
    assert.ok(match, name);
    return Function(params, match[1]);
  }
  let annotations = 0;
  const vm = { manualModalOpen: false, howToPlayModalOpen: false, manualOrochiRevealed: false, manualSpoilerConfirmOpen: false,
    _sfxPlay() {}, hideCardHover() {}, _howtoAnnotateCardRefs() { annotations++; }, $nextTick(fn) { fn(); }, $refs: {} };
  const open = guideMethod('openPlayManual'), close = guideMethod('closePlayManual');
  const request = guideMethod('manualRequestOrochi'), answer = guideMethod('manualAnswerOrochi', 'show');
  open.call(vm);
  answer.call(vm, true);
  assert.equal(vm.manualOrochiRevealed, false, 'confirmation cannot be skipped');
  request.call(vm);
  assert.equal(vm.manualSpoilerConfirmOpen, true);
  assert.equal(vm.manualOrochiRevealed, false, 'clicking the question mark does not reveal the character');
  answer.call(vm, false);
  assert.equal(vm.manualOrochiRevealed, false, 'declining keeps the character hidden');
  request.call(vm); answer.call(vm, true);
  assert.equal(vm.manualOrochiRevealed, true);
  close.call(vm); answer.call(vm, true); open.call(vm);
  assert.equal(vm.manualOrochiRevealed, false, 'closed or reopened guides do not retain approval');
  assert.equal(vm.manualSpoilerConfirmOpen, false);
  const pickOpen = guideMethod('openPickGuide'), pickClose = guideMethod('closePickGuide');
  pickOpen.call(vm);
  assert.equal(vm.manualModalOpen, false, 'only one guide is open at a time');
  assert.equal(vm.howToPlayModalOpen, true);
  assert.equal(annotations, 1);
  answer.call(vm, true);
  assert.equal(vm.manualOrochiRevealed, false, 'the pick guide also requires confirmation');
  request.call(vm); answer.call(vm, false);
  assert.equal(vm.manualOrochiRevealed, false);
  request.call(vm); answer.call(vm, true);
  assert.equal(vm.manualOrochiRevealed, true);
  assert.equal(annotations, 2, 'revealed advice keeps its card preview links');
  pickClose.call(vm); pickOpen.call(vm);
  assert.equal(vm.manualOrochiRevealed, false, 'reopening the pick guide hides spoilers');
  pickClose.call(vm);
  const manual = html.split('<div v-if="manualModalOpen"')[1].split('<!-- ===== ピックガイド')[0];
  assert.match(manual, /v-if="manualOrochiRevealed"[^>]*class="manual-callout blue/);
  // 目的別の7つの章（はじめに・星戦・カード・モード・用語・細則・操作）。絵文字は使わない
  assert.equal((manual.match(/class="pg-section"/g) || []).length, 7);
  assert.doesNotMatch(manual, /[\u{1F300}-\u{1FAFF}\u2694\u2728]/u);
});

test("battle end phase enforces the eight-card hand limit", () => {
  assert.match(html, /const BATTLE_HAND_LIMIT = 8/);
  assert.match(html, /await this\._battleEnforceHandLimit\(endingSide\)/);
  assert.match(html, /手札上限は\$\{BATTLE_HAND_LIMIT\}枚です/);
  assert.match(html, /dslAskCustomTargets\([\s\S]*?false, true/);
  assert.match(html, /player\[destination\]\.push\(card\)/);
});

test("pick guide annotates full nickname and card name before shorter aliases", () => {
  assert.match(html, /const full = c\.nickname \? `\$\{c\.nickname\}・\$\{c\.name\}` : c\.name/);
  assert.match(html, /Object\.keys\(nameMap\)\.sort\(\(a, b\) => b\.length - a\.length\)/);
  assert.match(html, /\.howto-card-ref\s*\{[\s\S]*?white-space:\s*nowrap/);
});

test("higanbana corner artwork decorates the top, mode and game-room screens without blocking UI", () => {
  // TOP・モード紹介・創世決戦に加え、星紡ぎ戦・理念構築戦の窓の後ろにも置く（3モードの見た目をそろえる）
  assert.equal((html.match(/src="ui_decorations\/higanbana-left\.png"/g) || []).length, 5);
  assert.equal((html.match(/src="ui_decorations\/higanbana-right\.png"/g) || []).length, 5);
  assert.match(html, /\.higanbana-corner\s*\{[\s\S]*?pointer-events:\s*none/);
  assert.match(html, /@media \(max-width:\s*700px\)\s*\{[\s\S]*?\.higanbana-corner\s*\{\s*display:\s*none/);
  assert.match(html, /\.gm-modal\s*\{[\s\S]*?position:\s*relative;\s*z-index:\s*1/);
});

test("card pool lazily loads smaller thumbnails without repeating Drive discovery", () => {
  assert.match(html, /Vue\.directive\("lazy-card-bg"/);
  assert.match(html, /IntersectionObserver/);
  assert.match(html, /rootMargin:\s*"600px 0px"/);
  assert.match(html, /v-lazy-card-bg="cardImageUrl\(card, 320\)"/);
  assert.match(html, /cardImageUrl\(card, width = 600\)/);
  assert.match(html, /localCardImageUrl\(no, !!card\.isKami, requestedWidth, this\.BUILD_VERSION\)/);
  assert.match(html, /assetWidth = Number\(width\) <= 400 \? 320 : 600/);
  assert.match(html, /driveThumbUrl\(fileId, requestedWidth\)/);
  assert.match(html, /!this\.driveFileMap \|\| Object\.keys\(this\.driveFileMap\)\.length === 0/);
  assert.doesNotMatch(html, /cardFileMap/);
  for (const width of [320, 600]) {
    assert.equal(fs.readdirSync(path.join(__dirname, "..", "card_images", String(width))).filter(name => name.endsWith(".webp")).length, 198);
    assert.equal(fs.readdirSync(path.join(__dirname, "..", "kami_card_images", String(width))).filter(name => name.endsWith(".webp")).length, 10);
  }
});

test("battle result frames winner dialogue and optional defeated Kami artwork", () => {
  const victoryMatch = html.match(/const KAMI_VICTORY_LINES = Object\.freeze\((\{[\s\S]*?\})\);/);
  assert.ok(victoryMatch);
  const victoryLines = new Function(`return (${victoryMatch[1]});`)();
  assert.deepEqual(Object.keys(victoryLines), ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
  for (let winner = 1; winner <= 10; winner++) {
    const expectedLosers = Array.from({ length: 10 }, (_, i) => String(i + 1)).filter(no => no !== String(winner));
    assert.deepEqual(Object.keys(victoryLines[String(winner)]), expectedLosers);
    assert.equal(Object.values(victoryLines[String(winner)]).every(line => typeof line === "string" && line.length > 0), true);
  }
  assert.equal(Object.values(victoryLines).reduce((sum, lines) => sum + Object.keys(lines).length, 0), 90);
  assert.match(html, /battleResultLoserKami\(\)/);
  assert.match(html, /battleResultVictoryLine\(\)/);
  assert.match(html, /battleResultVictoryLineClauses\(\)/);
  assert.match(html, /class="battle-result-dialogue-clause"/);
  assert.match(html, /text-wrap:\s*balance/);
  assert.match(html, /v-if="battleResultWinnerKami && battleResultLoserKami" class="battle-result-duel"/);
  assert.match(html, /class="battle-result-portrait winner"/);
  assert.match(html, /class="battle-result-portrait loser"/);
  assert.match(html, /v-if="battleResultWinnerKami && battleResultLoserKami" class="battle-result-dialogue"/);
  assert.match(html, /battleResultPortraitUrl\(battleResultLoserKami, 'defeat'\)/);
  assert.match(html, /kami_illustrations\/defeat\//);
  assert.match(html, /img\.dataset\.expression === 'defeat'/);
  assert.equal(fs.existsSync(path.join(__dirname, "..", "kami_illustrations", "defeat", "README.md")), true);
  const kamiManifest = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "kami_illustrations", "manifest.json"), "utf8"));
  for (const filename of Object.values(kamiManifest)) {
    assert.equal(fs.existsSync(path.join(__dirname, "..", "kami_illustrations", "defeat", filename)), true, filename);
  }
});

test("battle effect guidance and motion preferences are available", () => {
  assert.match(html, /battleEffectGuide/);
  assert.match(html, /dslTargetUnavailableReason/);
  assert.match(html, /battleDeckChoiceReason/);
  assert.match(html, /battleAnimationSpeed/);
  assert.match(html, /battleSetAnimationSpeed/);
  assert.match(html, /motion-minimal/);
  assert.match(html, /battleEndTurnWarnings/);
  assert.match(html, /battleRequestEndTurn/);
  assert.match(html, /battleCardFlights/);
  assert.match(html, /_battleShowCardFlight/);
  assert.match(html, /battleEffectLinks/);
  assert.match(html, /_battleShowEffectLink/);
  assert.match(html, /battleKeywordBanner/);
  assert.match(html, /_battleShowKeywordBanner/);
  assert.match(html, /相手が攻撃可能なカードを確認しています/);
  assert.match(html, /dslTargetProgressPercent/);
  assert.match(html, /dslTargetSelectionReady/);
  assert.match(html, /battleCpuPhaseClass/);
  assert.match(html, /battle-cpu-thinking-steps/);
  assert.match(html, /battleNetHealth/);
  assert.match(html, /battleNetDisconnectRemainingSec/);
  assert.match(html, /battle-disconnect-progress/);
  assert.match(html, /localOnline/);
  assert.match(html, /resyncing/);
  assert.match(html, /_battleBuildDiagnosticReport/);
  assert.match(html, /battleDownloadDiagnosticReport/);
  assert.match(html, /battleCopyDiagnosticReport/);
  assert.match(html, /battleDownloadReplay/);
  assert.match(html, /tsukuriyo-public-battle-history/);
  assert.match(html, /battleSubmitProblemReport/);
  assert.match(html, /submitBattleReport/);
  assert.match(html, /roomCodeMasked/);
  assert.match(html, /publicBoard/);
  assert.match(html, /battleResultSummaryStats/);
  assert.match(html, /battleResultReasonText/);
  assert.match(html, /battle-result-review-actions/);
  assert.match(html, /battleSample\.result && battleResultRevealReady && battleContext\.source !== 'tutorial' && !battleLogModal/);
  assert.match(html, /battleHistoryFilteredList/);
  assert.match(html, /battleHistoryStats/);
  assert.match(html, /downloadBattleHistory/);
  assert.match(html, /buildVersion: this\.BUILD_VERSION/);
  assert.match(html, /battle-mobile-nav/);
  assert.match(html, /battleMobileScroll/);
  assert.match(html, /対戦盤面の横移動/);
  assert.match(html, /battleNetworkBlocked/);
  assert.match(html, /battle-connection-blocker/);
  assert.match(html, /通信が復旧しました/);
  assert.match(html, /最新の共有盤面を確認してから操作を再開します/);
  assert.match(html, /battleNetworkBlockReason/);
  assert.match(html, /battleVersionCheckTimer/);
  assert.match(html, /battleVersionCheckToken/);
  assert.doesNotMatch(html, /alert\(message\)/);
  assert.match(html, /_battleBeginOpeningSequence/);
  assert.match(html, /if \(!options\.resume\) \{/);
  assert.match(html, /実際に開始演出を始めた時点から抑制時間を数える/);
  assert.match(html, /PublicVisibleLimit/);
  assert.match(html, /さらに表示/);
  assert.match(html, /for \(const room of candidates\)/);
  assert.match(html, /_findPublicMatch/);
  assert.match(html, /fetchPublicRoomsPage\(kind, null, 20\)/);
  assert.match(html, /this\.gsCreatePublic = true/);
  assert.match(html, /this\.sbCreatePublic = true/);
  assert.match(html, /this\.cbCreatePublic = true/);
  assert.doesNotMatch(html, /connecting \|\| !sbPublicRooms\.length/);
  assert.doesNotMatch(html, /connecting \|\| !cbPublicRooms\.length/);
  assert.doesNotMatch(html, /connecting \|\| !gsPublicSessions\.length/);
  assert.match(html, /PublicSessions = this\.gsPublicSessions\.filter/);
  assert.match(html, /PublicRooms = this\.sbPublicRooms\.filter/);
  assert.match(html, /PublicRooms = this\.cbPublicRooms\.filter/);
});

test("four-player pick arrival and numeric battle seats are explicit", () => {
  assert.match(html, /gm-pick-turn-callout/);
  assert.match(html, /次のピックです/);
  assert.match(html, /this\.\$watch\('gsIPickedThisStep'/);
  assert.match(html, /mySeat = Number\(mySeat\)/);
  assert.match(html, /oppSeat = Number\(oppSeat\)/);
  assert.match(html, /user\.getIdToken\(true\)/);
  assert.match(html, /authRetry === 0/);
  assert.match(html, /permission_denied/);
});

test("problem reports and replays exclude private battle resources", () => {
  const replayMethod = html.match(/async battleDownloadReplay\(\)[\s\S]*?\r?\n    },\r?\n    async battleSubmitProblemReport/);
  assert.ok(replayMethod);
  assert.doesNotMatch(replayMethod[0], /\.hand|\.deck/);
  assert.match(replayMethod[0], /roomCodeMasked/);
  const functions = fs.readFileSync(path.join(__dirname, "..", "functions", "index.js"), "utf8");
  assert.match(functions, /exports\.submitBattleReport = onCall/);
  assert.match(functions, /enforceRateLimit\(db, uid, "submitBattleReport", 5/);
  assert.match(functions, /encoded\.length > 200000/);
});

test("room joins use atomic claims and reject expired rooms", () => {
  const root = path.join(__dirname, "..");
  const session = fs.readFileSync(path.join(root, "session.js"), "utf8");
  const shield = fs.readFileSync(path.join(root, "shield_battle.js"), "utf8");
  const construct = fs.readFileSync(path.join(root, "construct_battle.js"), "utf8");
  for (const source of [session, shield, construct]) {
    assert.match(source, /\.transaction\(cur =>/);
    assert.match(source, /createdAt/);
    assert.match(source, /TTL_MS/);
  }
  assert.doesNotMatch(shield.match(/async function joinRoom[\s\S]*?\n}/)[0], /await ref\.update/);
  assert.doesNotMatch(construct.match(/async function joinConstructRoom[\s\S]*?\n}/)[0], /await ref\.update/);
  assert.match(construct, /privateConstructRooms\/\$\{roomCode\}\/\$\{role\}\/deck/);
  assert.match(construct, /fetchPrivateConstructDeck/);
  assert.doesNotMatch(construct, /child\(role\)\.update\(\{\s*deck:/);
  assert.match(html, /_battleHiddenDeckCards\(oppInfo\.deckCount, this\.CONSTRUCT_DECK_SIZE\)/);
  assert.match(shield, /privateShieldRooms\/\$\{roomCode\}\/\$\{role\}\/deck/);
  assert.match(shield, /submitPrivateShieldDeck/);
  assert.match(html, /_battleHiddenDeckCards\(oppInfo\.deckCount, DECK_SIZE\)/);
});

test("mulligan, reroll, evolution and kami image replacement UX stays intentional", () => {
  const mulligan = html.match(/<div v-if="battleMulligan"[\s\S]*?<div class="battle-board">/);
  assert.ok(mulligan);
  assert.doesNotMatch(mulligan[0], /フィールドを確認/);
  assert.match(html, /<div class="reroll-candidate-list">\s*<div v-for="\(card, i\) in dslOptionalModal\.cards"/);
  assert.match(html, /cards: Array\.isArray\(options\.cards\)/);
  assert.match(html, /'reroll',\s*\{ cards: candidates \}/);
  assert.doesNotMatch(html, /\.battle-card\.field-card\.evolved::after/);
  assert.match(html, /KAMI_ILLUST_MANIFEST_URL/);
  assert.match(html, /kami_illustrations\/manifest\.json/);
  assert.match(html, /file\.localUrl/);
});
test("battle opening, legacy readiness, Orochi cut-ins and scoring skip stay wired", () => {
  assert.match(html, /deck\.splice\(0, Math\.min\(4, deck\.length\)\)/);
  assert.match(html, /初期手札はマリガン時点で4枚[\s\S]*?this\._battleDrawForTurn\(side\)/);
  assert.match(html, /legacy-action-sick/);
  assert.match(html, /summon-piyopiyo/);
  assert.match(html, /legacy-action-both/);
  assert.match(html, /mode: 'orochi-seal-four', imgUrl: divineSkill1EyeUrl\(kami\)/);
  assert.doesNotMatch(html, /kami_cutin_eyes\/10\.png|yamata-no-orochi-chibi\.webp/);
  assert.match(html, /orochi-skill2/);
  assert.match(html, /this\._sfxStop\('endofwar'\)/);
  assert.match(html, /gsSkipScoringReveal/);
});

test("four-player scoring keeps its vertical Kami reveal and victory BGM", () => {
  assert.match(html, /:src="kamiSelectionIllustrationUrl\(gsScoringWinnerKami\)"/);
  // 最終結果では1位だけを大きく見せる。右に1位のカミの勝利の一枚絵（10柱・縦2:3）、2〜4位はちびキャラの札、
  // 点数の内訳は「点数の内訳」を開いたときに、同じ形のまま1位と2〜4位のそれぞれへ棒と数字を足す。絵が読めなければ神託の儀の縦長の絵にする
  const victory = html.match(/const KAMI_VICTORY_ILLUST_FILES = Object\.freeze\(\{([\s\S]*?)\}\);/);
  assert.ok(victory, "KAMI_VICTORY_ILLUST_FILES was not found");
  const victoryFiles = [...victory[1].matchAll(/'(\d+)': '([^']+)'/g)];
  assert.deepEqual(victoryFiles.map(m => m[1]), ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  for (const [, , file] of victoryFiles) {
    assert.match(file, /^kami_illustrations\/victory\/[\w-]+-[a-f0-9]{12}\.webp$/);
    assert.ok(fs.existsSync(path.join(__dirname, '..', file)), file);
  }
  assert.match(html, /class="gm-scoring-hero"[\s\S]{0,200}:src="\(!gsScoringHeroFailed && gsScoringWinnerVictoryUrl\) \|\| kamiSelectionIllustrationUrl\(gsScoringWinnerKami\)"[\s\S]{0,200}@error="gsScoringHeroFailed = true"/);
  assert.match(html, /v-for="\(row, i\) in gsScoreRows\.slice\(1\)"[\s\S]{0,400}class="gm-podium-chibi"><img v-if="row\.chibi" :src="row\.chibi"/);
  assert.match(html, /<div v-if="gsScoringWinnerRow" class="gm-podium-winner"[\s\S]{0,1000}<div v-if="gsScoringDetailsOpen" class="gm-podium-breakdown">[\s\S]{0,1400}gsScoringWinnerRow\.converted \}\}/);
  assert.match(html, /<ol v-if="gsScoreRows\.length > 1" class="gm-podium-others">[\s\S]{0,1400}<span v-if="gsScoringDetailsOpen" class="gm-podium-card-parts">/);
  assert.match(html, /gsScoringDetailsOpen = !gsScoringDetailsOpen">点数の内訳/);
  assert.match(html, /GS_SCORING_KAMI_LINES/);
  assert.match(html, /gsScoringWinnerLine/);
  assert.match(html, /100% \{ opacity: 1; transform: scale\(1\); filter: brightness\(1\); \}/);
  const skip = html.match(/gsSkipScoringReveal\(\) \{([\s\S]*?)\r?\n    \},/);
  assert.ok(skip, "scoring skip handler was not found");
  assert.match(skip[1], /_bgmPlay\('victory'\)/);
  assert.doesNotMatch(skip[1], /_bgmStopCurrentSource|bgmCurrentKey\s*=\s*null/);
});

test("summoning sickness uses circling chicks and Orochi has the requested skill line", () => {
  assert.match(html, /\.summon-piyopiyo i::before \{ content:'🐥'/);
  assert.match(html, /@keyframes piyopiyoChickOrbitKf/);
  assert.match(html, /skill1: "終焉の刻は近づいているぞ"/);
});

test("Genesis mode opens an eight-scene illustrated world prologue", () => {
  assert.match(html, /const GENESIS_STORY_SCENES = Object\.freeze/);
  assert.match(html, /else if \(key === 'game'\) this\.openGenesisStory\(\)/);
  assert.match(html, /class="genesis-story-overlay"/);
  assert.match(html, /finishGenesisStory\(\)/);
  assert.match(html, /genesisStoryKeydown\(event\)/);
  assert.match(html, /toggleGenesisStoryPlayback\(\)/);
  assert.match(html, /_genesisStorySchedule\(\)/);
  assert.match(html, /this\._genesisStoryTimer = setTimeout/);
  assert.match(html, /genesisStoryPlaying \? '一時停止' : '再生'/);
  assert.match(html, /width: min\(1760px, calc\(100vw - 8px\)\)/);
  assert.match(html, /word-break: auto-phrase/);
  assert.match(html, /text-wrap: balance/);
  assert.match(html, /genesis-story-auto-label/);
  assert.match(html, /genesis-story-timeline-fill/);
  assert.match(html, /class="genesis-story-next"/);
  assert.match(html, /'次の絵へ'/);
  assert.doesNotMatch(html, /八つ首の龍/);
  assert.match(html, /aria-label="クリックして次の絵へ進む"/);
  assert.match(html, /@click="genesisStoryStep\(1\)"/);
  assert.match(html, /const GENESIS_STORY_SCENE_DURATION_MS = 10000/);
  assert.match(html, /const GENESIS_STORY_SCENE_DURATIONS_MS = Object\.freeze\(\[12000, 8000, 16000, 16000, 8000, 8000, 8000, 14000\]\)/);
  assert.match(html, /const GENESIS_STORY_TOTAL_DURATION_MS = GENESIS_STORY_SCENE_DURATIONS_MS\.reduce/);
  assert.equal((html.match(/duration: GENESIS_STORY_SCENE_DURATIONS_MS\[\d\]/g) || []).length, 8);
  const scenes = Array.from(html.matchAll(/image: '(genesis_story\/[^']+\.webp)'/g), m => m[1]);
  assert.equal(scenes.length, 8);
  assert.ok(html.includes(`preload" as="image" href="${scenes[0]}"`));
  assert.match(html, /'full-cast': genesisStoryIndex >= 3/);
  assert.match(html, /\.genesis-story-image\.full-cast \{ width: 100%; animation-name: genesisStoryFocus/);
  assert.match(html, /width: 110%; max-width: none/);
  assert.match(html, /translate3d\(-9\.091%,0,0\)/);
  assert.doesNotMatch(html, /class="genesis-story-nav/);
  assert.doesNotMatch(html, /第一景|第二景|第三景|第四景|第五景|第六景|第七景|第八景/);
  assert.match(html, /\u540c\u3058\u8a00\u8449\u3092\u4ea4\u308f\u3057\u306a\u304c\u3089\u3082/);
  assert.match(html, /\u7121\u6570\u306e\u9f8d/);
  assert.match(html, /\u4e5d\u67f1\u306e\u30ab\u30df/);
  assert.match(html, /\u4f55\u306e\u524d\u89e6\u308c\u3082\u306a\u304f/);
  assert.match(html, /\u53e4\u3044\u4f1d\u627f\u306e\u4e2d\u3060\u3051\u306b\u5b58\u5728\u3059\u308b/);
  assert.doesNotMatch(html, /\u7570\u306a\u308b\u8a00\u8449|\u516b\u3064\u306e\u9996|\u59cb\u539f\u306e\u9f8d/);
  const root = path.join(__dirname, "..");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "optimized_assets.json"), "utf8"));
  const preview = fs.readFileSync(path.join(root, "bgm/op-preview.html"), "utf8");
  const previewImages = Array.from(preview.match(/const IMAGES = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g), m => `genesis_story/${m[1]}.webp`);
  assert.deepEqual(previewImages, scenes);
  const ids = ["five-regions", "dragon-awakens", "world-falls", "kami-battle",
    "empty-victory", "legacy-found", "legacy-council", "genesis-decision"];
  scenes.forEach((url, i) => {
    const stem = `genesis_story/0${i + 1}-${ids[i]}-sumi`;
    const info = manifest["import:" + stem];
    const bytes = fs.readFileSync(path.join(root, url));
    const hash = require("node:crypto").createHash("sha256").update(bytes).digest("hex").slice(0, 12);
    assert.equal(url, `${stem}-${hash}.webp`);
    assert.equal(info.file, url);
    assert.equal(info.bytes, bytes.length);
    assert.ok(bytes.length <= 300000);
    assert.deepEqual([info.width, info.height], [1600, 900]);
  });
});

test("Genesis prologue synchronizes its dedicated non-looping BGM", () => {
  assert.match(html, /genesisOp:\s*\{[^}]*file:\s*'genesis-op\.mp3'[^}]*category:\s*'story'[^}]*loop:\s*false/);
  assert.match(html, /!\['result', 'story'\]\.includes\(BGM_FILES\[key\]\.category\)/);
  assert.match(html, /async _bgmPlay\(key, options = \{\}\)/);
  assert.match(html, /const playedOffsetSec = shouldLoop \? 0 : Math\.min\(requestedOffsetSec, maxOffsetSec\);[\s\S]*source\.start\(startAt, playedOffsetSec\)/);
  assert.match(html, /_genesisStorySceneStartMs\(index\)/);
  assert.match(html, /_genesisStoryCurrentOffsetMs\(\)/);
  assert.match(html, /_genesisStoryPlayBgmAt\(0\)/);
  assert.match(html, /_bgmPlay\('genesisOp', \{ offsetSec:/);
  assert.match(html, /if \(this\.genesisStoryPlaying && !silent\) this\._genesisStoryPlayBgmAt/);
  assert.match(html, /_genesisStoryStopBgm\(\)/);
  assert.match(html, /_genesisStoryRestorePreviousBgm\(\)/);
  assert.equal(fs.existsSync(path.join(__dirname, "..", "bgm", "genesis-op.mp3")), true);
});

test("Kashima disables choices whose required targets do not exist", () => {
  const ability = effectSpec["72"].能力.find(entry => entry.契機 === "出現時");
  const choice = ability.処理.find(action => action.操作 === "選択");
  assert.equal(choice.選択肢.length, 3);
  assert.deepEqual(choice.選択肢[0].条件.存在.絞込, ["レリック"]);
  assert.equal(choice.選択肢[0].条件.存在.領域, "hand");
  assert.equal(choice.選択肢[1].条件.存在.比較, "untapped");
  assert.equal(choice.選択肢[1].処理[0].対象.比較, "untapped");
  assert.equal(choice.選択肢[2].条件.存在.領域, "hand");
});

test("settings screen gathers sound, motion, battle and data options", () => {
  assert.match(html, /<div v-if="settingsModalOpen" class="battle-zone-modal settings-modal" role="dialog" aria-modal="true"/);
  for (const handler of ["toggleMasterMute", "toggleMuteWhenHidden", "battleSetAnimationSpeed", "setReduceMotionPref",
    "battleToggleTurnTimer", "battleToggleEndTurnAssist", "toggleCpuAutoPlay",
    "resetTutorialProgress", "resetSettingsToDefault"]) {
    assert.ok(html.includes(`@change="${handler}`) || html.includes(`@click="${handler}`), handler);
  }
  assert.match(html, /@click\.stop="openSettings\('sound'\)"/, "top header opens settings");
  assert.match(html, /settings-open-btn" @click\.stop="openSettings\('battle'\)"/, "battle header opens settings");
  for (const key of ["tsukuriyo_masterMuted", "tsukuriyo_muteWhenHidden", "tsukuriyo_reduceMotion"]) assert.ok(html.includes(key), key);
});

test("field zones hold up to 7 legacies and 5 relics", () => {
  const methodMatch = html.match(/\r?\n    battleFieldLimit\(zone\) \{\r?\n([\s\S]*?)\r?\n    \},/);
  assert.ok(methodMatch, "battleFieldLimit was not found");
  const battleFieldLimit = new Function("zone", methodMatch[1]);
  assert.equal(battleFieldLimit("legacies"), 7);
  assert.equal(battleFieldLimit("relics"), 5);
  // 置き場の上限はすべて battleFieldLimit を通す（レガシー専用の判定だけが7を直接使う）
  const literalChecks = Array.from(html.matchAll(/^.*\.length\s*(?:>=|<)\s*7\b.*$/gm), match => match[0].trim()).filter(line => !/\bhand\b/.test(line));
  for (const line of literalChecks) assert.match(line, /legacies/, line);
  assert.match(html, /\(me\.relics \|\| \[\]\)\.length >= this\.battleFieldLimit\('relics'\)/, "hand glow and end-turn warnings use the relic limit");
  assert.doesNotMatch(html, /(?:\}|レリック)フィールドには7枚まで配置できます/, "notices show the limit of each zone");
  assert.match(html, /フィールドには、レガシーは7枚まで、レリックは5枚まで置けます'/);
  assert.match(html, /<b>相手のレリック<\/b>最大5枚/);
});
