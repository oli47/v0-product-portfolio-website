/**
 * The demo design system's stylesheet: tokens and every shared primitive class
 * (buttons, chips, toggles, tabs, fields, blocks, toast, drawer, scrim, email),
 * scoped under `.eds` so nothing leaks into the portfolio around a demo.
 * First ported from screens/newsletter.html; sizes are the app's own px at 1x.
 */
import { C } from '@/components/demos/edrone-tokens'

/** The product's colour tokens (edrone-tokens.tsx) as the stylesheet's
 *  variables: one source for the demos drawn in CSS and those drawn inline. */
const TOKENS = Object.entries({
  ink: C.ink, body: C.body, muted: C.muted, border: C.border, focus: C.focus, yellow: C.yellow,
  surface: C.surface, mint: C.mint, mintMark: C.mintMark, mintInk: C.mintInk, blue: C.blue,
  blueInk: C.blueInk, grey: C.grey, greyInk: C.greyInk, violet: C.violet, violetTint: C.violetTint,
  amber: C.amber, amberInk: C.amberInk, orange: C.orange, orangeInk: C.orangeInk, red: C.red, redInk: C.redInk,
}).map(([k, v]) => `--n-${k}:${v}`).join(';')

export const DS_CSS = `
.eds{${TOKENS};position:absolute;inset:0;background:#fff;overflow:hidden;-webkit-font-smoothing:antialiased}
.eds *{box-sizing:border-box}
.eds svg.lucide{width:20px;height:20px;stroke-width:1.6}
.eds h1{font-size:36px;font-weight:500;letter-spacing:-.4px;line-height:44px}
.eds .row{display:flex;align-items:center}
.eds .btn{height:40px;display:inline-flex;align-items:center;gap:8px;padding:0 14px;border:1px solid var(--n-border);border-radius:3px;font-size:16px;background:#fff;white-space:nowrap}
.eds .btn svg{width:18px;height:18px}
.eds .btn.primary{background:var(--n-yellow);border-color:var(--n-ink)}
.eds .btn.ghost{border-color:transparent}
.eds .tabs{display:inline-flex;background:var(--n-grey);border-radius:3px;padding:3px}
.eds .tabs div{padding:7px 12px;font-size:15px;color:var(--n-body);display:flex;gap:8px;align-items:center;border-radius:3px}
.eds .tabs div.on{background:#fff;color:var(--n-ink);box-shadow:0 1px 2px rgba(0,0,0,.06)}
.eds .tabs b{font-weight:400;font-size:12px;background:#E9E9E9;padding:1px 6px;border-radius:2px;color:var(--n-body)}
.eds .tabs div.on b{background:var(--n-grey)}
.eds .chip{display:inline-flex;align-items:center;gap:5px;font-size:13px;padding:3px 8px;border-radius:3px;white-space:nowrap}
.eds .chip svg{width:13px;height:13px}
.eds .chip.green{background:var(--n-mintMark);color:#fff}
.eds .chip.mint{background:var(--n-mint);color:var(--n-mintInk)}
.eds .chip.white{background:#fff;color:var(--n-ink)}
.eds .chip.grey{background:#E6E6E6;color:var(--n-greyInk)}
.eds .chip.blue{background:var(--n-blue);color:var(--n-blueInk)}
.eds .chip.violet{background:var(--n-violet);color:#fff}
.eds .pair{display:inline-flex;background:var(--n-mintMark);border-radius:3px;padding:2px;gap:2px}
.eds .pair .chip{padding:2px 7px}
.eds .mail{background:#fff;color:#1b1b1b;overflow:hidden}
.eds .mail .logo{display:flex;justify-content:center;padding:14px 0 10px}
.eds .ak{display:block;background:currentColor;-webkit-mask:url(/logos/ania-kruk.svg) center/contain no-repeat;mask:url(/logos/ania-kruk.svg) center/contain no-repeat}
.eds .mail .nav{display:flex;justify-content:center;gap:18px;font-size:9px;letter-spacing:1.4px;padding-bottom:10px;color:#555}
.eds .mail .hero{position:relative;isolation:isolate;background-size:cover;background-position:center}
.eds .mail .hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(250,247,242,.88) 0%,rgba(250,247,242,.55) 38%,rgba(250,247,242,0) 62%)}
.eds .mail .hero.dark::before{background:linear-gradient(90deg,rgba(20,16,14,.6) 0%,rgba(20,16,14,.25) 45%,rgba(20,16,14,0) 70%)}
.eds .mail .hero.dark .ttl{color:#fff}
.eds .mail .hero .ttl{position:absolute;z-index:1;left:8%;top:22%;color:#2b2622;font-weight:600;line-height:1.02;letter-spacing:.5px}
.eds .mail .copy{text-align:center;padding:16px 10% 6px}
.eds .mail .copy h3{font-weight:600;letter-spacing:.3px}
.eds .mail .copy p{color:#666;margin-top:6px}
.eds .mail .cta{display:block;margin:12px auto 4px;background:#1b1b1b;color:#fff;letter-spacing:1.6px;text-align:center}
.eds .prods{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 6%}
.eds .prod .img{aspect-ratio:1;background-size:330%;background-color:#f4f1ec}
.eds .prod .n{margin-top:6px}
.eds .prod .p{font-weight:600}
.eds .grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:24px}
.eds .nc{border-radius:3px;padding:16px;height:448px;display:flex;flex-direction:column}
.eds .nc.sent{background:var(--n-mint)}
.eds .nc.draft{background:var(--n-grey)}
.eds .nc .thumb{height:300px;background:#fff;overflow:hidden;position:relative}
.eds .nc .thumb .mail{position:absolute;left:0;top:0;width:100%}
.eds .nc h4{font-size:20px;font-weight:500;margin-top:18px;letter-spacing:-.1px}
.eds .nc .sub{font-size:15px;color:var(--n-body);margin-top:8px;line-height:21px;height:42px;overflow:hidden}
.eds .nc .foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center}
.eds .nc .when{font-size:14px;color:var(--n-body)}
.eds .wiz-head{display:flex;justify-content:space-between;align-items:center;height:44px}
.eds .steps{display:flex;align-items:center;gap:12px;margin-top:22px;font-size:16px;color:var(--n-body)}
.eds .steps .s{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:3px}
.eds .steps .s .n{width:22px;height:22px;border-radius:11px;border:1px solid var(--n-border);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--n-body)}
.eds .steps .s.done .n{background:var(--n-mintMark);border-color:var(--n-mintMark);color:#fff}
.eds .steps .s.done .n svg{width:13px;height:13px;stroke-width:2.4}
.eds .steps .s.on{background:#F3F8FF;color:var(--n-focus);box-shadow:inset 0 0 0 1px #CFE2FF}
.eds .steps .s.on .n{border-color:var(--n-focus);background:var(--n-focus);color:#fff}
.eds .steps .sep{color:#cfcfcf}
.eds .split{position:absolute;left:24px;right:24px;top:150px;bottom:24px;display:flex;gap:24px}
.eds .preview{flex:0 0 52%;background:var(--n-surface);border:1px solid var(--n-border);border-radius:3px;position:relative;overflow:hidden}
.eds .devices{position:absolute;left:14px;top:14px;display:flex;flex-direction:column;gap:2px;background:#fff;border:1px solid var(--n-border);border-radius:3px;padding:4px}
.eds .devices div{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:2px;color:var(--n-body)}
.eds .devices div.on{background:#F3F8FF;color:var(--n-focus)}
.eds .devices svg{width:17px;height:17px}
.eds .inbox{position:absolute;left:64px;right:24px;top:20px;bottom:0;background:#fff;border:1px solid var(--n-border);border-bottom:0;border-radius:3px 3px 0 0;padding:20px 24px 0;overflow:hidden}
.eds .inbox .subj{font-size:17px;display:flex;justify-content:space-between;align-items:center}
.eds .inbox .from{display:flex;gap:12px;align-items:center;margin-top:14px;font-size:14px}
.eds .inbox .from .av{width:36px;height:36px;border-radius:18px;background:#1b1b1b;color:#fff;display:flex;align-items:center;justify-content:center}
.eds .inbox .from small{display:block;color:var(--n-body);font-size:12px;margin-top:1px}
.eds .inbox .body{margin:16px -24px 0;border-top:1px solid var(--n-border);background:#F6F6F6;padding:18px 0 0;display:flex;justify-content:center}
.eds .inbox .body .mail{width:560px}
.eds .side{flex:1;position:relative;min-width:0}
.eds .label{font-size:15px;color:var(--n-ink);margin-bottom:8px}
.eds .field{border:1px solid var(--n-border);border-radius:3px;height:44px;padding:0 12px;display:flex;align-items:center;gap:8px;font-size:15px;background:#fff}
.eds .field.focus{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.eds .field .r{margin-left:auto;color:var(--n-body)}
.eds .field svg{width:17px;height:17px;color:var(--n-body)}
.eds .hint{font-size:13px;color:var(--n-body);margin-top:6px;line-height:18px}
.eds .sect{font-size:22px;font-weight:500;margin-bottom:16px}
.eds .toggle{width:40px;height:22px;border-radius:11px;background:#E2E2E2;position:relative;flex:none}
.eds .toggle::after{content:'';position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:9px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
.eds .toggle.on{background:var(--n-focus)}
.eds .toggle.on::after{left:20px}
.eds .seg{display:flex;gap:8px}
.eds .seg div{flex:1;border:1px solid var(--n-border);border-radius:3px;height:44px;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:15px}
.eds .seg div.on{border-color:var(--n-focus);background:#F3F8FF;color:var(--n-focus)}
.eds .seg svg{width:17px;height:17px}
.eds .opt{border:1px solid var(--n-border);border-radius:3px;padding:14px 16px;display:flex;gap:14px;align-items:flex-start;margin-bottom:10px}
.eds .opt.on{border-color:var(--n-focus);background:#F7FAFF}
.eds .radio{width:18px;height:18px;border-radius:9px;border:1.5px solid #C7C7C7;flex:none;margin-top:2px}
.eds .opt.on .radio{border:5px solid var(--n-focus)}
.eds .opt .t{font-size:16px}
.eds .opt .d{font-size:14px;color:var(--n-body);margin-top:3px}
.eds .opt .cnt{margin-left:auto;text-align:right;font-size:16px;white-space:nowrap}
.eds .opt .cnt small{display:block;font-size:12px;color:var(--n-body)}
.eds .note{border-radius:3px;padding:12px 14px;font-size:14px;display:flex;gap:10px;line-height:20px}
.eds .note.ok{background:#F2FCF6;border:1px solid #9BE2B5;border-left:3px solid var(--n-mintMark);color:var(--n-mintInk)}
.eds .note svg{width:18px;height:18px;flex:none;margin-top:1px}
.eds .bt{position:absolute;left:24px;right:24px;top:150px;bottom:24px;display:flex;border:1px solid var(--n-border);border-radius:3px;overflow:hidden}
.eds .bt .canvas{flex:1;background:var(--n-surface);position:relative;overflow:hidden}
.eds .bt .tabsv{width:76px;background:#F2F2F2;border-left:1px solid var(--n-border);display:flex;flex-direction:column;align-items:center;padding-top:10px;gap:4px}
.eds .bt .tabsv div{width:64px;padding:10px 0;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;color:#8a8a8a;border-radius:3px}
.eds .bt .tabsv div.on{background:#fff;color:var(--n-ink)}
.eds .bt .panel{width:480px;border-left:1px solid var(--n-border);padding:24px;background:#fff}
.eds .blocks{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.eds .blocks div{border:1px solid var(--n-border);border-radius:3px;height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:11px;letter-spacing:.6px;color:var(--n-ink)}
.eds .blocks svg{width:24px;height:24px;stroke-width:1.3}
.eds .blocks div.on{border-color:var(--n-focus);color:var(--n-focus);background:#F7FAFF}
.eds .sel{outline:2px solid var(--n-focus);outline-offset:0;position:relative}
.eds .sel .tag{position:absolute;left:-2px;top:-26px;background:var(--n-focus);color:#fff;font-size:12px;padding:4px 8px;border-radius:3px 3px 0 0;display:flex;gap:6px;align-items:center}
.eds .sel .tag svg{width:13px;height:13px}
.eds .sel .tools{position:absolute;right:-2px;top:-30px;display:flex;gap:2px;background:var(--n-focus);padding:4px;border-radius:3px 3px 0 0}
.eds .sel .tools svg{width:15px;height:15px;color:#fff}
.eds .check{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--n-border);align-items:flex-start}
.eds .check .ic{width:24px;height:24px;border-radius:12px;background:var(--n-mint);color:var(--n-mintMark);display:flex;align-items:center;justify-content:center;flex:none}
.eds .check .ic svg{width:14px;height:14px;stroke-width:2.6}
.eds .check .k{font-size:14px;color:var(--n-body)}
.eds .check .v{font-size:16px;margin-top:3px}
.eds .check .e{margin-left:auto;color:var(--n-focus);font-size:14px}
.eds .dim{position:absolute;inset:0;background:rgba(5,5,5,.32)}
.eds .drawer{position:absolute;right:0;top:0;bottom:0;width:640px;z-index:6;transition:transform 520ms cubic-bezier(.22,.8,.2,1);background:#fff;box-shadow:-8px 0 32px rgba(0,0,0,.12);padding:24px 28px}
.eds .drawer .kpi{padding:12px 16px}
.eds .drawer .kpi .v{font-size:26px}
.eds .kpis{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
.eds .kpi{background:var(--n-surface);border-radius:3px;padding:14px 16px}
.eds .kpi .k{font-size:14px;color:var(--n-body)}
.eds .kpi .v{font-size:28px;margin-top:4px;letter-spacing:-.3px}
.eds .kpi .v span{color:var(--n-muted)}
.eds .kpi .d{margin-top:8px;display:flex;gap:8px;align-items:center;font-size:13px;color:var(--n-body)}
.eds .wh{position:absolute;left:24px;right:24px;top:18px;height:48px;display:flex;align-items:center}
.eds .wh .camp{display:flex;flex-direction:column;justify-content:center}
.eds .wh .crumb{font-size:13px;color:var(--n-body);display:flex;align-items:center;gap:6px}
.eds .wh .crumb svg{width:14px;height:14px}
.eds .wh .nm{font-size:20px;font-weight:500;display:flex;align-items:center;gap:8px;margin-top:1px;letter-spacing:-.1px}
.eds .wh .nm svg{width:16px;height:16px;color:var(--n-muted)}
.eds .wh .saved{font-size:12px;color:var(--n-body);font-weight:400;display:flex;gap:4px;align-items:center}
.eds .wh .saved svg{width:13px;height:13px;color:var(--n-mintMark)}
.eds .wh .steps{position:absolute;left:50%;transform:translateX(-50%);margin:0;font-size:15px;gap:8px}
.eds .wh .acts{margin-left:auto;display:flex;align-items:center;gap:8px}
.eds .vsep{width:1px;height:28px;background:var(--n-border);margin:0 4px}
.eds .split{top:86px;bottom:20px;left:24px;right:24px}
.eds .bt{top:86px;bottom:20px;left:20px;right:20px}
.eds .scrim{position:absolute;inset:0;background:rgba(5,5,5,.36);z-index:5;transition:opacity 420ms ease}
.eds .tagc{display:inline-flex;align-items:center;gap:4px;background:var(--n-blue);color:var(--n-blueInk);border-radius:3px;padding:1px 7px;font-size:14px;margin:0 1px}
.eds .tagc svg{width:12px;height:12px}
.eds .blk{border:1px solid var(--n-border);border-radius:3px;padding:16px 18px;margin-bottom:12px;background:#fff}
.eds .blk.click{display:flex;align-items:center;gap:16px}
.eds .blk .bh{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.eds .blk .bt2{font-size:16px;font-weight:500}
.eds .blk .k{font-size:14px;color:var(--n-body)}
.eds .blk .v{font-size:16px;margin-top:4px}
.eds .blk .chev{margin-left:auto;color:var(--n-body)}
.eds .ic-tile{width:40px;height:40px;border-radius:3px;background:var(--n-surface);border:1px solid var(--n-border);display:flex;align-items:center;justify-content:center;flex:none}
.eds .ic-tile svg{width:20px;height:20px}
.eds .var{display:flex;gap:12px;padding:10px 0}
.eds .var+.var{border-top:1px solid #EFEFEF}
.eds .var .vl{width:24px;height:24px;border-radius:3px;background:var(--n-grey);font-size:13px;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
.eds .var .vl.b{background:var(--n-blue);color:var(--n-blueInk)}
.eds .var .s1{font-size:16px}
.eds .var .s2{font-size:14px;color:var(--n-body);margin-top:3px}
.eds .modes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.eds .modes div{border:1px solid var(--n-border);border-radius:3px;padding:14px 16px;display:flex;gap:12px;align-items:center;font-size:16px}
.eds .modes div small{display:block;font-size:13px;color:var(--n-body);margin-top:2px}
.eds .modes div.on{border-color:var(--n-focus);background:#F7FAFF}
.eds .modes div.on .ic-tile{background:#fff;border-color:#CFE2FF;color:var(--n-focus)}
.eds .sendto{border:1px solid var(--n-border);border-radius:3px;background:var(--n-surface);padding:34px 20px 30px;text-align:center;margin-top:12px}
.eds .sendto .ic-tile{margin:0 auto;width:52px;height:52px;background:#fff}
.eds .sendto .ic-tile svg{width:24px;height:24px}
.eds .sel2{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--n-border);background:#fff;border-radius:3px;height:44px;padding:0 12px;font-size:16px}
.eds .sel2 svg{width:17px;height:17px}
.eds .fieldx{border:1px solid var(--n-border);border-radius:3px;min-height:44px;padding:10px 12px;font-size:15px;background:#fff;display:flex;align-items:center;flex-wrap:wrap;gap:2px;line-height:22px}
.eds .fieldx.focus{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.eds .minibtns{display:flex;gap:6px;margin-top:8px}
.eds .minibtns div{font-size:13px;color:var(--n-body);border:1px solid var(--n-border);border-radius:3px;padding:4px 8px;display:flex;gap:5px;align-items:center}
.eds .minibtns svg{width:14px;height:14px}
.eds .dtabs{display:flex;gap:4px;border-bottom:1px solid var(--n-border);margin-top:18px}
.eds .dtabs div{padding:10px 12px;font-size:15px;color:var(--n-body);border-bottom:2px solid transparent;margin-bottom:-1px}
.eds .dtabs div.on{color:var(--n-ink);border-color:var(--n-ink)}
.eds .drawer .kpis3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.eds .inbox{padding:0;top:20px}
.eds .irow{display:flex;align-items:center;gap:14px;height:52px;padding:0 18px;font-size:14px;border-bottom:1px solid var(--n-border);background:#fff}
.eds .irow .ck{width:16px;height:16px;border:1.5px solid #C7C7C7;border-radius:2px;flex:none}
.eds .irow svg{width:17px;height:17px;color:#B5B5B5;flex:none}
.eds .irow .snd{font-weight:600;width:110px;flex:none}
.eds .irow .isub{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eds .irow .isub b{font-weight:600}
.eds .irow .isub span{color:var(--n-body)}
.eds .irow .tm{font-weight:600;font-size:13px}
.eds .inbox .body{margin:0;padding-top:24px}
.eds .mfoot{background:#F4F1EC;text-align:center;color:#6b6259;margin-top:20px}
.eds .blk.ok{border-color:#A8E4BF}
.eds .blk.click{gap:16px}
.eds .gb{display:inline-flex;align-items:center;font-size:14px;color:var(--n-greyInk);background:var(--n-grey);border-radius:3px;padding:2px 8px;margin-left:4px}
.eds .okc{flex:none}
.eds .blk.todo{border-style:dashed;border-color:#CFCFCF}
.eds .todoc{width:22px;height:22px;border-radius:11px;border:1.5px dashed #BDBDBD;flex:none}
.eds .addl{margin-left:auto;display:flex;align-items:center;gap:4px;color:var(--n-focus);font-size:15px}
.eds .addl svg{width:16px;height:16px}
.eds .btn.primary.off{background:#F2F2F2;border-color:#E5E5E5;color:#A3A3A3}
.eds .blk .v .chip{vertical-align:middle;margin-top:-3px}
.eds .okc{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:11px;color:var(--n-mintMark);background:var(--n-mint)}
.eds .okc svg{width:13px;height:13px;stroke-width:2.4}
.eds .blk .rt{margin-left:auto;display:flex;align-items:center;gap:12px}
.eds .ab{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;padding-left:36px}
.eds .toast{position:absolute;left:24px;bottom:20px;z-index:7;background:#1b1b1b;color:#fff;border-radius:4px;padding:14px 18px;display:flex;align-items:center;gap:14px;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.25);overflow:hidden}
.eds .toast svg{width:18px;height:18px}
.eds .toast b{font-weight:600;color:var(--n-yellow);margin-left:12px}
.eds .toast .cd{color:#9a9a9a;font-size:14px}
.eds .toast .bar{position:absolute;left:0;bottom:0;height:3px;width:80%;background:var(--n-yellow)}
.eds .nc.sched{background:var(--n-blue)}
.eds .ab span{font-size:13px;color:var(--n-body);background:var(--n-surface);border:1px solid #EDEDED;border-radius:3px;padding:2px 8px}
.eds .segtabs{display:flex;background:var(--n-grey);border-radius:3px;padding:3px}
.eds .segtabs div{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:38px;font-size:15px;color:var(--n-body);border-radius:3px}
.eds .segtabs div.on{background:#fff;color:var(--n-ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.eds .segtabs svg{width:17px;height:17px}
.eds .aud{border:1px solid var(--n-border);border-radius:3px;padding:20px;margin-top:16px}
.eds .aud .big{font-size:40px;font-weight:500;letter-spacing:-.5px;line-height:1}
.eds .pad{position:absolute;left:24px;top:24px;right:24px;bottom:0}
.eds .tg{transition:transform 120ms ease, filter 120ms ease, opacity 420ms ease, border-color 260ms ease, box-shadow 260ms ease, background-color 260ms ease, color 260ms ease}
.eds .seg div,.eds .opt,.eds .chip,.eds .s,.eds .s .n{transition:border-color 260ms ease, background-color 260ms ease, color 260ms ease, box-shadow 260ms ease}
@keyframes nl-in{from{opacity:0}to{opacity:1}}
@keyframes eds-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.eds .eds-float{animation:eds-float 3.2s ease-in-out infinite}
.eds .nl-in{animation:nl-in 420ms cubic-bezier(.2,.7,.2,1) both}
.eds .big{transition:color 200ms ease}
@media (prefers-reduced-motion: reduce){.eds *{animation:none !important;transition:none !important}}
.eds .tg.pr{transform:scale(.97);filter:brightness(.94)}
.eds .toggle::after{transition:left 260ms cubic-bezier(.3,.7,.2,1)}
.eds .toggle{transition:background 260ms ease}
.eds .blk{transition:border-color 250ms ease, box-shadow 250ms ease}
.eds .blk.look{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.eds .okc,.eds .todoc{transition:all 250ms ease}
@keyframes nl-bar{from{width:100%}to{width:0}}
@keyframes nl-up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.eds .toast{animation:nl-up 380ms cubic-bezier(.2,.7,.2,1) 180ms both}
.eds .toast .bar{animation:nl-bar 8s linear both}
.eds .cnt-in{animation:nl-up 260ms ease-out both}
/* ── Shared components (core.tsx). One size per thing, one radius (3px). ── */
.eds .chip.focus{background:var(--n-focus);color:#fff}
.eds .chip.amber{background:var(--n-amber);color:var(--n-amberInk)}
.eds .chip.orange{background:var(--n-orange);color:var(--n-orangeInk)}
.eds .chip.red{background:var(--n-red);color:var(--n-redInk)}
.eds .pair .chip.white{color:var(--n-mintInk)}
.eds .chip.off{background:#E6E6E6;color:#8A8A8A}
.eds .mpad{position:absolute;inset:0;padding:18px 16px}
.eds .mh1{font-size:24px;font-weight:500;letter-spacing:-.3px;line-height:30px}
.eds .head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.eds .btn.sm{height:38px;padding:0 12px;font-size:15px}
.eds .tabs.fill{display:flex}
.eds .tabs.fill div{flex:1;justify-content:center;padding:7px 6px}
.eds .tabs.icons div{padding:7px 9px}
.eds .kpi{min-width:0}
.eds .kpi.line{background:#fff;border:1px solid var(--n-border)}
.eds .kpi.sm{padding:10px 12px}
.eds .kpi.sm .k{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eds .kpi.sm .v{font-size:22px}
.eds .kpi.sm .d{margin-top:6px}
.eds .grab{width:36px;height:4px;border-radius:2px;background:#DADADA;margin:0 auto 12px}
.eds .drawer.sheet{width:100%;top:44px;padding:10px 16px 16px;border-radius:14px 14px 0 0;box-shadow:0 -8px 32px rgba(0,0,0,.14);overflow:hidden}
.eds .dhead{display:flex;align-items:center;justify-content:space-between;gap:12px}
.eds .dhead .x{display:flex;color:var(--n-body)}
.eds .sq{width:32px;height:32px;border-radius:3px;display:flex;align-items:center;justify-content:center;flex:none}
.eds .sq svg{width:17px;height:17px}
.eds .card{background:#fff;border:1px solid var(--n-border);border-radius:3px}
.eds .panel{border:1px solid var(--n-border);border-radius:3px;background:#fff;padding:20px}
.eds .panel .well{margin-top:16px;padding:16px;background:var(--n-surface);border-radius:3px}
.eds .toast{border-radius:3px}
.eds .toggle.sm{width:34px;height:20px}
.eds .toggle.sm::after{width:16px;height:16px}
.eds .toggle.sm.on::after{left:16px}
`

/** Lucide 0.460 icon nodes, copied in so the demos need no icon package. */
export const DS_ICONS: Record<string, [string, Record<string, string>][]> = {
  'shield': [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]],
  'lock': [["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 10 0v4"}]],
  'user-x': [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["line",{"x1":"17","x2":"22","y1":"8","y2":"13"}],["line",{"x1":"22","x2":"17","y1":"8","y2":"13"}]],
  'archive': [["rect",{"width":"20","height":"5","x":"2","y":"3","rx":"1"}],["path",{"d":"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{"d":"M10 12h4"}]],
  'clock': [["circle",{"cx":"12","cy":"12","r":"10"}],["polyline",{"points":"12 6 12 12 16 14"}]],
  'settings': [["path",{"d":"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{"cx":"12","cy":"12","r":"3"}]],
  'mail-open': [["path",{"d":"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"}],["path",{"d":"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"}]],
  'sparkles': [["path",{"d":"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{"d":"M20 3v4"}],["path",{"d":"M22 5h-4"}],["path",{"d":"M4 17v2"}],["path",{"d":"M5 18H3"}]],
  'store': [["path",{"d":"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"}],["path",{"d":"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}],["path",{"d":"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"}],["path",{"d":"M2 7h20"}],["path",{"d":"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"}]],
  'shopping-bag': [["path",{"d":"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}],["path",{"d":"M3 6h18"}],["path",{"d":"M16 10a4 4 0 0 1-8 0"}]],
  'link': [["path",{"d":"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{"d":"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]],
  'plug': [["path",{"d":"M12 22v-5"}],["path",{"d":"M9 8V2"}],["path",{"d":"M15 8V2"}],["path",{"d":"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]],
  'globe': [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{"d":"M2 12h20"}]],
  'circle-dashed': [["path",{"d":"M10.1 2.182a10 10 0 0 1 3.8 0"}],["path",{"d":"M13.9 21.818a10 10 0 0 1-3.8 0"}],["path",{"d":"M17.609 3.721a10 10 0 0 1 2.69 2.7"}],["path",{"d":"M2.182 13.9a10 10 0 0 1 0-3.8"}],["path",{"d":"M20.279 17.609a10 10 0 0 1-2.7 2.69"}],["path",{"d":"M21.818 10.1a10 10 0 0 1 0 3.8"}],["path",{"d":"M3.721 6.391a10 10 0 0 1 2.7-2.69"}],["path",{"d":"M6.391 20.279a10 10 0 0 1-2.69-2.7"}]],
  'loader': [["path",{"d":"M12 2v4"}],["path",{"d":"m16.2 7.8 2.9-2.9"}],["path",{"d":"M18 12h4"}],["path",{"d":"m16.2 16.2 2.9 2.9"}],["path",{"d":"M12 18v4"}],["path",{"d":"m4.9 19.1 2.9-2.9"}],["path",{"d":"M2 12h4"}],["path",{"d":"m4.9 4.9 2.9 2.9"}]],
  'eye-off': [["path",{"d":"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{"d":"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{"d":"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{"d":"m2 2 20 20"}]],

  'panel-left': [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}]],
  'search': [["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]],
  'bell': [["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}],["path",{"d":"M10.3 21a1.94 1.94 0 0 0 3.4 0"}]],
  'loader-circle': [["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],
  'radio': [["path",{"d":"M4.9 19.1C1 15.2 1 8.8 4.9 4.9"}],["path",{"d":"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"}],["circle",{"cx":"12","cy":"12","r":"2"}],["path",{"d":"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"}],["path",{"d":"M19.1 4.9C23 8.8 23 15.1 19.1 19"}]],
  'message-square-text': [["path",{"d":"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}],["path",{"d":"M13 8H7"}],["path",{"d":"M17 12H7"}]],
  'mail': [["rect",{"width":"20","height":"16","x":"2","y":"4","rx":"2"}],["path",{"d":"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}]],
  'workflow': [["rect",{"width":"8","height":"8","x":"3","y":"3","rx":"2"}],["path",{"d":"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{"width":"8","height":"8","x":"13","y":"13","rx":"2"}]],
  'app-window': [["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2"}],["path",{"d":"M10 4v4"}],["path",{"d":"M2 8h20"}],["path",{"d":"M6 4v4"}]],
  'calendar-heart': [["path",{"d":"M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7"}],["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["path",{"d":"M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z"}]],
  'chart-pie': [["path",{"d":"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{"d":"M21.21 15.89A10 10 0 1 1 8 2.83"}]],

  'arrow-left': [["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],
  'pencil': [["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],
  'check': [["path",{"d":"M20 6 9 17l-5-5"}]],
  'send': [["path",{"d":"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{"d":"m21.854 2.147-10.94 10.939"}]],
  'arrow-right': [["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],
  'calendar-check': [["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M3 10h18"}],["path",{"d":"m9 16 2 2 4-4"}]],
  'monitor': [["rect",{"width":"20","height":"14","x":"2","y":"3","rx":"2"}],["line",{"x1":"8","x2":"16","y1":"21","y2":"21"}],["line",{"x1":"12","x2":"12","y1":"17","y2":"21"}]],
  'tablet': [["rect",{"width":"16","height":"20","x":"4","y":"2","rx":"2","ry":"2"}],["line",{"x1":"12","x2":"12.01","y1":"18","y2":"18"}]],
  'smartphone': [["rect",{"width":"14","height":"20","x":"5","y":"2","rx":"2","ry":"2"}],["path",{"d":"M12 18h.01"}]],
  'star': [["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],
  'users': [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["path",{"d":"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{"d":"M16 3.13a4 4 0 0 1 0 7.75"}]],
  'filter': [["polygon",{"points":"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"}]],
  'file-up': [["path",{"d":"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{"d":"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{"d":"M12 12v6"}],["path",{"d":"m15 15-3-3-3 3"}]],
  'zap': [["path",{"d":"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],
  'chevrons-up-down': [["path",{"d":"m7 15 5 5 5-5"}],["path",{"d":"m7 9 5-5 5 5"}]],
  'circle-check': [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m9 12 2 2 4-4"}]],
  'repeat': [["path",{"d":"m17 2 4 4-4 4"}],["path",{"d":"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{"d":"m7 22-4-4 4-4"}],["path",{"d":"M21 13v1a4 4 0 0 1-4 4H3"}]],
  'chevron-right': [["path",{"d":"m9 18 6-6-6-6"}]],
  'plus': [["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],
  'chart-line': [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"m19 9-5 5-4-4-3 3"}]],
  'layout-grid': [["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],
  'table': [["path",{"d":"M12 3v18"}],["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M3 15h18"}]],
  'play': [["polygon",{"points":"6 3 20 12 6 21 6 3"}]],
  'x': [["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],
  'trending-up': [["polyline",{"points":"22 7 13.5 15.5 8.5 10.5 2 17"}],["polyline",{"points":"16 7 22 7 22 13"}]],
  'calendar-clock': [["path",{"d":"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"}],["path",{"d":"M16 2v4"}],["path",{"d":"M8 2v4"}],["path",{"d":"M3 10h5"}],["path",{"d":"M17.5 17.5 16 16.3V14"}],["circle",{"cx":"16","cy":"16","r":"6"}]],
  'tag': [["path",{"d":"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{"cx":"7.5","cy":"7.5","r":".5","fill":"currentColor"}]],
  'arrow-up': [["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],
  'arrow-down': [["path",{"d":"M12 5v14"}],["path",{"d":"m19 12-7 7-7-7"}]],
  'copy': [["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],
  'trash-2': [["path",{"d":"M3 6h18"}],["path",{"d":"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{"d":"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{"x1":"10","x2":"10","y1":"11","y2":"17"}],["line",{"x1":"14","x2":"14","y1":"11","y2":"17"}]],
  'shapes': [["path",{"d":"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"}],["rect",{"x":"3","y":"14","width":"7","height":"7","rx":"1"}],["circle",{"cx":"17.5","cy":"17.5","r":"3.5"}]],
  'layout-template': [["rect",{"width":"18","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"9","height":"7","x":"3","y":"14","rx":"1"}],["rect",{"width":"5","height":"7","x":"16","y":"14","rx":"1"}]],
  'panels-top-left': [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M9 21V9"}]],
  'images': [["path",{"d":"M18 22H4a2 2 0 0 1-2-2V6"}],["path",{"d":"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"}],["circle",{"cx":"12","cy":"8","r":"2"}],["rect",{"width":"16","height":"16","x":"6","y":"2","rx":"2"}]],
  'cloud-upload': [["path",{"d":"M12 13v8"}],["path",{"d":"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{"d":"m8 17 4-4 4 4"}]],
  'hand': [["path",{"d":"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{"d":"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{"d":"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{"d":"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]],
  'eye': [["path",{"d":"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{"cx":"12","cy":"12","r":"3"}]],
  'columns-3': [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"M15 3v18"}]],
  'rows-3': [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M21 9H3"}],["path",{"d":"M21 15H3"}]],
  'user': [["path",{"d":"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{"cx":"12","cy":"7","r":"4"}]],
}
