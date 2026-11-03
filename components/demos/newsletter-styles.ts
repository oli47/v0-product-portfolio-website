/**
 * The newsletter screens' stylesheet, ported from screens/newsletter.html (the
 * source of the static nl-*.png renders) and scoped under `.nlx`, so the demo
 * and the screenshots stay one design. Sizes are the app's own px at 1x.
 */
export const NL_CSS = `
.nlx{--n-ink:#050505;--n-body:#545454;--n-muted:#A3A3A3;--n-border:#E5E5E5;--n-focus:#006CFA;--n-yellow:#FFFF8C;--n-surface:#FAFAFA;--n-mint:#D3F8E2;--n-mintMark:#24A850;--n-mintInk:#06471B;--n-blue:#E0EEFF;--n-blueInk:#0A3266;--n-grey:#F2F2F2;--n-greyInk:#313131;--n-violet:#542CFA;--n-violetTint:#F7F5FF;position:absolute;inset:0;background:#fff;overflow:hidden;-webkit-font-smoothing:antialiased}
.nlx *{box-sizing:border-box}
.nlx svg.lucide{width:20px;height:20px;stroke-width:1.6}
.nlx h1{font-size:36px;font-weight:500;letter-spacing:-.4px;line-height:44px}
.nlx .row{display:flex;align-items:center}
.nlx .btn{height:40px;display:inline-flex;align-items:center;gap:8px;padding:0 14px;border:1px solid var(--n-border);border-radius:3px;font-size:16px;background:#fff;white-space:nowrap}
.nlx .btn svg{width:18px;height:18px}
.nlx .btn.primary{background:var(--n-yellow);border-color:var(--n-ink)}
.nlx .btn.ghost{border-color:transparent}
.nlx .tabs{display:inline-flex;background:var(--n-grey);border-radius:3px;padding:3px}
.nlx .tabs div{padding:7px 12px;font-size:15px;color:var(--n-body);display:flex;gap:8px;align-items:center;border-radius:3px}
.nlx .tabs div.on{background:#fff;color:var(--n-ink);box-shadow:0 1px 2px rgba(0,0,0,.06)}
.nlx .tabs b{font-weight:400;font-size:12px;background:#E9E9E9;padding:1px 6px;border-radius:2px;color:var(--n-body)}
.nlx .tabs div.on b{background:var(--n-grey)}
.nlx .chip{display:inline-flex;align-items:center;gap:5px;font-size:13px;padding:3px 8px;border-radius:3px;white-space:nowrap}
.nlx .chip svg{width:13px;height:13px}
.nlx .chip.green{background:var(--n-mintMark);color:#fff}
.nlx .chip.mint{background:var(--n-mint);color:var(--n-mintInk)}
.nlx .chip.white{background:#fff;color:var(--n-ink)}
.nlx .chip.grey{background:#E6E6E6;color:var(--n-greyInk)}
.nlx .chip.blue{background:var(--n-blue);color:var(--n-blueInk)}
.nlx .chip.violet{background:var(--n-violet);color:#fff}
.nlx .pair{display:inline-flex;background:var(--n-mintMark);border-radius:3px;padding:2px;gap:2px}
.nlx .pair .chip{padding:2px 7px}
.nlx .mail{background:#fff;color:#1b1b1b;overflow:hidden}
.nlx .mail .logo{display:flex;justify-content:center;padding:14px 0 10px}
.nlx .ak{display:block;background:currentColor;-webkit-mask:url(/logos/ania-kruk.svg) center/contain no-repeat;mask:url(/logos/ania-kruk.svg) center/contain no-repeat}
.nlx .mail .nav{display:flex;justify-content:center;gap:18px;font-size:9px;letter-spacing:1.4px;padding-bottom:10px;color:#555}
.nlx .mail .hero{position:relative;isolation:isolate;background-size:cover;background-position:center}
.nlx .mail .hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(250,247,242,.88) 0%,rgba(250,247,242,.55) 38%,rgba(250,247,242,0) 62%)}
.nlx .mail .hero.dark::before{background:linear-gradient(90deg,rgba(20,16,14,.6) 0%,rgba(20,16,14,.25) 45%,rgba(20,16,14,0) 70%)}
.nlx .mail .hero.dark .ttl{color:#fff}
.nlx .mail .hero .ttl{position:absolute;z-index:1;left:8%;top:22%;color:#2b2622;font-weight:600;line-height:1.02;letter-spacing:.5px}
.nlx .mail .copy{text-align:center;padding:16px 10% 6px}
.nlx .mail .copy h3{font-weight:600;letter-spacing:.3px}
.nlx .mail .copy p{color:#666;margin-top:6px}
.nlx .mail .cta{display:block;margin:12px auto 4px;background:#1b1b1b;color:#fff;letter-spacing:1.6px;text-align:center}
.nlx .prods{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 6%}
.nlx .prod .img{aspect-ratio:1;background-size:330%;background-color:#f4f1ec}
.nlx .prod .n{margin-top:6px}
.nlx .prod .p{font-weight:600}
.nlx .grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:24px}
.nlx .nc{border-radius:3px;padding:16px;height:448px;display:flex;flex-direction:column}
.nlx .nc.sent{background:var(--n-mint)}
.nlx .nc.draft{background:var(--n-grey)}
.nlx .nc .thumb{height:300px;background:#fff;overflow:hidden;position:relative}
.nlx .nc .thumb .mail{position:absolute;left:0;top:0;width:100%}
.nlx .nc h4{font-size:20px;font-weight:500;margin-top:18px;letter-spacing:-.1px}
.nlx .nc .sub{font-size:15px;color:var(--n-body);margin-top:8px;line-height:21px;height:42px;overflow:hidden}
.nlx .nc .foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center}
.nlx .nc .when{font-size:14px;color:var(--n-body)}
.nlx .wiz-head{display:flex;justify-content:space-between;align-items:center;height:44px}
.nlx .steps{display:flex;align-items:center;gap:12px;margin-top:22px;font-size:16px;color:var(--n-body)}
.nlx .steps .s{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:3px}
.nlx .steps .s .n{width:22px;height:22px;border-radius:11px;border:1px solid var(--n-border);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--n-body)}
.nlx .steps .s.done .n{background:var(--n-mintMark);border-color:var(--n-mintMark);color:#fff}
.nlx .steps .s.done .n svg{width:13px;height:13px;stroke-width:2.4}
.nlx .steps .s.on{background:#F3F8FF;color:var(--n-focus);box-shadow:inset 0 0 0 1px #CFE2FF}
.nlx .steps .s.on .n{border-color:var(--n-focus);background:var(--n-focus);color:#fff}
.nlx .steps .sep{color:#cfcfcf}
.nlx .split{position:absolute;left:24px;right:24px;top:150px;bottom:24px;display:flex;gap:24px}
.nlx .preview{flex:0 0 1000px;background:var(--n-surface);border:1px solid var(--n-border);border-radius:3px;position:relative;overflow:hidden}
.nlx .devices{position:absolute;left:14px;top:14px;display:flex;flex-direction:column;gap:2px;background:#fff;border:1px solid var(--n-border);border-radius:3px;padding:4px}
.nlx .devices div{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:2px;color:var(--n-body)}
.nlx .devices div.on{background:#F3F8FF;color:var(--n-focus)}
.nlx .devices svg{width:17px;height:17px}
.nlx .inbox{position:absolute;left:150px;right:150px;top:20px;bottom:0;background:#fff;border:1px solid var(--n-border);border-bottom:0;border-radius:3px 3px 0 0;padding:20px 24px 0;overflow:hidden}
.nlx .inbox .subj{font-size:17px;display:flex;justify-content:space-between;align-items:center}
.nlx .inbox .from{display:flex;gap:12px;align-items:center;margin-top:14px;font-size:14px}
.nlx .inbox .from .av{width:36px;height:36px;border-radius:18px;background:#1b1b1b;color:#fff;display:flex;align-items:center;justify-content:center}
.nlx .inbox .from small{display:block;color:var(--n-body);font-size:12px;margin-top:1px}
.nlx .inbox .body{margin:16px -24px 0;border-top:1px solid var(--n-border);background:#F6F6F6;padding:18px 0 0;display:flex;justify-content:center}
.nlx .inbox .body .mail{width:560px}
.nlx .side{flex:1;position:relative;min-width:0}
.nlx .label{font-size:15px;color:var(--n-ink);margin-bottom:8px}
.nlx .field{border:1px solid var(--n-border);border-radius:3px;height:44px;padding:0 12px;display:flex;align-items:center;gap:8px;font-size:15px;background:#fff}
.nlx .field.focus{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.nlx .field .r{margin-left:auto;color:var(--n-body)}
.nlx .field svg{width:17px;height:17px;color:var(--n-body)}
.nlx .hint{font-size:13px;color:var(--n-body);margin-top:6px;line-height:18px}
.nlx .sect{font-size:22px;font-weight:500;margin-bottom:16px}
.nlx .toggle{width:40px;height:22px;border-radius:11px;background:#E2E2E2;position:relative;flex:none}
.nlx .toggle::after{content:'';position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:9px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
.nlx .toggle.on{background:var(--n-focus)}
.nlx .toggle.on::after{left:20px}
.nlx .seg{display:flex;gap:8px}
.nlx .seg div{flex:1;border:1px solid var(--n-border);border-radius:3px;height:44px;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:15px}
.nlx .seg div.on{border-color:var(--n-focus);background:#F3F8FF;color:var(--n-focus)}
.nlx .seg svg{width:17px;height:17px}
.nlx .opt{border:1px solid var(--n-border);border-radius:3px;padding:14px 16px;display:flex;gap:14px;align-items:flex-start;margin-bottom:10px}
.nlx .opt.on{border-color:var(--n-focus);background:#F7FAFF}
.nlx .radio{width:18px;height:18px;border-radius:9px;border:1.5px solid #C7C7C7;flex:none;margin-top:2px}
.nlx .opt.on .radio{border:5px solid var(--n-focus)}
.nlx .opt .t{font-size:16px}
.nlx .opt .d{font-size:14px;color:var(--n-body);margin-top:3px}
.nlx .opt .cnt{margin-left:auto;text-align:right;font-size:16px;white-space:nowrap}
.nlx .opt .cnt small{display:block;font-size:12px;color:var(--n-body)}
.nlx .note{border-radius:3px;padding:12px 14px;font-size:14px;display:flex;gap:10px;line-height:20px}
.nlx .note.ok{background:#F2FCF6;border:1px solid #9BE2B5;border-left:3px solid var(--n-mintMark);color:var(--n-mintInk)}
.nlx .note svg{width:18px;height:18px;flex:none;margin-top:1px}
.nlx .bt{position:absolute;left:24px;right:24px;top:150px;bottom:24px;display:flex;border:1px solid var(--n-border);border-radius:3px;overflow:hidden}
.nlx .bt .canvas{flex:1;background:var(--n-surface);position:relative;overflow:hidden}
.nlx .bt .tabsv{width:76px;background:#F2F2F2;border-left:1px solid var(--n-border);display:flex;flex-direction:column;align-items:center;padding-top:10px;gap:4px}
.nlx .bt .tabsv div{width:64px;padding:10px 0;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;color:#8a8a8a;border-radius:3px}
.nlx .bt .tabsv div.on{background:#fff;color:var(--n-ink)}
.nlx .bt .panel{width:480px;border-left:1px solid var(--n-border);padding:24px;background:#fff}
.nlx .blocks{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.nlx .blocks div{border:1px solid var(--n-border);border-radius:3px;height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:11px;letter-spacing:.6px;color:var(--n-ink)}
.nlx .blocks svg{width:24px;height:24px;stroke-width:1.3}
.nlx .blocks div.on{border-color:var(--n-focus);color:var(--n-focus);background:#F7FAFF}
.nlx .sel{outline:2px solid var(--n-focus);outline-offset:0;position:relative}
.nlx .sel .tag{position:absolute;left:-2px;top:-26px;background:var(--n-focus);color:#fff;font-size:12px;padding:4px 8px;border-radius:3px 3px 0 0;display:flex;gap:6px;align-items:center}
.nlx .sel .tag svg{width:13px;height:13px}
.nlx .sel .tools{position:absolute;right:-2px;top:-30px;display:flex;gap:2px;background:var(--n-focus);padding:4px;border-radius:3px 3px 0 0}
.nlx .sel .tools svg{width:15px;height:15px;color:#fff}
.nlx .check{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--n-border);align-items:flex-start}
.nlx .check .ic{width:24px;height:24px;border-radius:12px;background:var(--n-mint);color:var(--n-mintMark);display:flex;align-items:center;justify-content:center;flex:none}
.nlx .check .ic svg{width:14px;height:14px;stroke-width:2.6}
.nlx .check .k{font-size:14px;color:var(--n-body)}
.nlx .check .v{font-size:16px;margin-top:3px}
.nlx .check .e{margin-left:auto;color:var(--n-focus);font-size:14px}
.nlx .dim{position:absolute;inset:0;background:rgba(5,5,5,.32)}
.nlx .drawer{position:absolute;right:0;top:0;bottom:0;width:640px;z-index:6;transition:transform 520ms cubic-bezier(.22,.8,.2,1);background:#fff;box-shadow:-8px 0 32px rgba(0,0,0,.12);padding:24px 28px}
.nlx .drawer .kpi{padding:12px 16px}
.nlx .drawer .kpi .v{font-size:26px}
.nlx .kpis{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
.nlx .kpi{background:var(--n-surface);border-radius:3px;padding:14px 16px}
.nlx .kpi .k{font-size:14px;color:var(--n-body)}
.nlx .kpi .v{font-size:28px;margin-top:4px;letter-spacing:-.3px}
.nlx .kpi .v span{color:var(--n-muted)}
.nlx .kpi .d{margin-top:8px;display:flex;gap:8px;align-items:center;font-size:13px;color:var(--n-body)}
.nlx .wh{position:absolute;left:24px;right:24px;top:18px;height:48px;display:flex;align-items:center}
.nlx .wh .camp{display:flex;flex-direction:column;justify-content:center}
.nlx .wh .crumb{font-size:13px;color:var(--n-body);display:flex;align-items:center;gap:6px}
.nlx .wh .crumb svg{width:14px;height:14px}
.nlx .wh .nm{font-size:20px;font-weight:500;display:flex;align-items:center;gap:8px;margin-top:1px;letter-spacing:-.1px}
.nlx .wh .nm svg{width:16px;height:16px;color:var(--n-muted)}
.nlx .wh .saved{font-size:12px;color:var(--n-body);font-weight:400;display:flex;gap:4px;align-items:center}
.nlx .wh .saved svg{width:13px;height:13px;color:var(--n-mintMark)}
.nlx .wh .steps{position:absolute;left:50%;transform:translateX(-50%);margin:0;font-size:15px;gap:8px}
.nlx .wh .acts{margin-left:auto;display:flex;align-items:center;gap:8px}
.nlx .vsep{width:1px;height:28px;background:var(--n-border);margin:0 4px}
.nlx .split{top:86px;bottom:20px;left:24px;right:24px}
.nlx .bt{top:86px;bottom:20px;left:20px;right:20px}
.nlx .scrim{position:absolute;inset:0;background:rgba(5,5,5,.36);z-index:5;transition:opacity 420ms ease}
.nlx .tagc{display:inline-flex;align-items:center;gap:4px;background:var(--n-blue);color:var(--n-blueInk);border-radius:3px;padding:1px 7px;font-size:14px;margin:0 1px}
.nlx .tagc svg{width:12px;height:12px}
.nlx .blk{border:1px solid var(--n-border);border-radius:3px;padding:16px 18px;margin-bottom:12px;background:#fff}
.nlx .blk.click{display:flex;align-items:center;gap:16px}
.nlx .blk .bh{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.nlx .blk .bt2{font-size:16px;font-weight:500}
.nlx .blk .k{font-size:14px;color:var(--n-body)}
.nlx .blk .v{font-size:16px;margin-top:4px}
.nlx .blk .chev{margin-left:auto;color:var(--n-body)}
.nlx .ic-tile{width:40px;height:40px;border-radius:3px;background:var(--n-surface);border:1px solid var(--n-border);display:flex;align-items:center;justify-content:center;flex:none}
.nlx .ic-tile svg{width:20px;height:20px}
.nlx .var{display:flex;gap:12px;padding:10px 0}
.nlx .var+.var{border-top:1px solid #EFEFEF}
.nlx .var .vl{width:24px;height:24px;border-radius:3px;background:var(--n-grey);font-size:13px;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
.nlx .var .vl.b{background:var(--n-blue);color:var(--n-blueInk)}
.nlx .var .s1{font-size:16px}
.nlx .var .s2{font-size:14px;color:var(--n-body);margin-top:3px}
.nlx .modes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.nlx .modes div{border:1px solid var(--n-border);border-radius:3px;padding:14px 16px;display:flex;gap:12px;align-items:center;font-size:16px}
.nlx .modes div small{display:block;font-size:13px;color:var(--n-body);margin-top:2px}
.nlx .modes div.on{border-color:var(--n-focus);background:#F7FAFF}
.nlx .modes div.on .ic-tile{background:#fff;border-color:#CFE2FF;color:var(--n-focus)}
.nlx .sendto{border:1px solid var(--n-border);border-radius:3px;background:var(--n-surface);padding:34px 20px 30px;text-align:center;margin-top:12px}
.nlx .sendto .ic-tile{margin:0 auto;width:52px;height:52px;background:#fff}
.nlx .sendto .ic-tile svg{width:24px;height:24px}
.nlx .sel2{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--n-border);background:#fff;border-radius:3px;height:44px;padding:0 12px;font-size:16px}
.nlx .sel2 svg{width:17px;height:17px}
.nlx .fieldx{border:1px solid var(--n-border);border-radius:3px;min-height:44px;padding:10px 12px;font-size:15px;background:#fff;display:flex;align-items:center;flex-wrap:wrap;gap:2px;line-height:22px}
.nlx .fieldx.focus{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.nlx .minibtns{display:flex;gap:6px;margin-top:8px}
.nlx .minibtns div{font-size:13px;color:var(--n-body);border:1px solid var(--n-border);border-radius:3px;padding:4px 8px;display:flex;gap:5px;align-items:center}
.nlx .minibtns svg{width:14px;height:14px}
.nlx .dtabs{display:flex;gap:4px;border-bottom:1px solid var(--n-border);margin-top:18px}
.nlx .dtabs div{padding:10px 12px;font-size:15px;color:var(--n-body);border-bottom:2px solid transparent;margin-bottom:-1px}
.nlx .dtabs div.on{color:var(--n-ink);border-color:var(--n-ink)}
.nlx .drawer .kpis3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.nlx .inbox{padding:0;top:20px}
.nlx .irow{display:flex;align-items:center;gap:14px;height:52px;padding:0 18px;font-size:14px;border-bottom:1px solid var(--n-border);background:#fff}
.nlx .irow .ck{width:16px;height:16px;border:1.5px solid #C7C7C7;border-radius:2px;flex:none}
.nlx .irow svg{width:17px;height:17px;color:#B5B5B5;flex:none}
.nlx .irow .snd{font-weight:600;width:110px;flex:none}
.nlx .irow .isub{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nlx .irow .isub b{font-weight:600}
.nlx .irow .isub span{color:var(--n-body)}
.nlx .irow .tm{font-weight:600;font-size:13px}
.nlx .inbox .body{margin:0;padding-top:24px}
.nlx .mfoot{background:#F4F1EC;text-align:center;color:#6b6259;margin-top:20px}
.nlx .blk.ok{border-color:#A8E4BF}
.nlx .blk.click{gap:16px}
.nlx .gb{display:inline-flex;align-items:center;font-size:14px;color:var(--n-greyInk);background:var(--n-grey);border-radius:3px;padding:2px 8px;margin-left:4px}
.nlx .okc{flex:none}
.nlx .blk.todo{border-style:dashed;border-color:#CFCFCF}
.nlx .todoc{width:22px;height:22px;border-radius:11px;border:1.5px dashed #BDBDBD;flex:none}
.nlx .addl{margin-left:auto;display:flex;align-items:center;gap:4px;color:var(--n-focus);font-size:15px}
.nlx .addl svg{width:16px;height:16px}
.nlx .btn.primary.off{background:#F2F2F2;border-color:#E5E5E5;color:#A3A3A3}
.nlx .blk .v .chip{vertical-align:middle;margin-top:-3px}
.nlx .okc{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:11px;color:var(--n-mintMark);background:var(--n-mint)}
.nlx .okc svg{width:13px;height:13px;stroke-width:2.4}
.nlx .blk .rt{margin-left:auto;display:flex;align-items:center;gap:12px}
.nlx .ab{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;padding-left:36px}
.nlx .toast{position:absolute;left:24px;bottom:20px;z-index:7;background:#1b1b1b;color:#fff;border-radius:4px;padding:14px 18px;display:flex;align-items:center;gap:14px;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.25);overflow:hidden}
.nlx .toast svg{width:18px;height:18px}
.nlx .toast b{font-weight:600;color:var(--n-yellow);margin-left:12px}
.nlx .toast .cd{color:#9a9a9a;font-size:14px}
.nlx .toast .bar{position:absolute;left:0;bottom:0;height:3px;width:80%;background:var(--n-yellow)}
.nlx .nc.sched{background:var(--n-blue)}
.nlx .ab span{font-size:13px;color:var(--n-body);background:var(--n-surface);border:1px solid #EDEDED;border-radius:3px;padding:2px 8px}
.nlx .segtabs{display:flex;background:var(--n-grey);border-radius:3px;padding:3px}
.nlx .segtabs div{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:38px;font-size:15px;color:var(--n-body);border-radius:3px}
.nlx .segtabs div.on{background:#fff;color:var(--n-ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.nlx .segtabs svg{width:17px;height:17px}
.nlx .aud{border:1px solid var(--n-border);border-radius:3px;padding:20px;margin-top:16px}
.nlx .aud .big{font-size:40px;font-weight:500;letter-spacing:-.5px;line-height:1}
.nlx .pad{position:absolute;left:24px;top:24px;right:24px;bottom:0}
.nlx .tg{transition:transform 120ms ease, filter 120ms ease, opacity 420ms ease, border-color 260ms ease, box-shadow 260ms ease, background-color 260ms ease, color 260ms ease}
.nlx .seg div,.nlx .opt,.nlx .chip,.nlx .s,.nlx .s .n{transition:border-color 260ms ease, background-color 260ms ease, color 260ms ease, box-shadow 260ms ease}
@keyframes nl-in{from{opacity:0;transform:scale(.992)}to{opacity:1;transform:none}}
.nlx .nl-in{animation:nl-in 420ms cubic-bezier(.2,.7,.2,1) both}
.nlx .big{transition:color 200ms ease}
@media (prefers-reduced-motion: reduce){.nlx *{animation:none !important;transition:none !important}}
.nlx .tg.pr{transform:scale(.97);filter:brightness(.94)}
.nlx .toggle::after{transition:left 260ms cubic-bezier(.3,.7,.2,1)}
.nlx .toggle{transition:background 260ms ease}
.nlx .blk{transition:border-color 250ms ease, box-shadow 250ms ease}
.nlx .blk.look{border-color:var(--n-focus);box-shadow:0 0 0 3px #E0EEFF}
.nlx .okc,.nlx .todoc{transition:all 250ms ease}
@keyframes nl-bar{from{width:100%}to{width:0}}
@keyframes nl-up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.nlx .toast{animation:nl-up 380ms cubic-bezier(.2,.7,.2,1) 180ms both}
.nlx .toast .bar{animation:nl-bar 8s linear both}
.nlx .cnt-in{animation:nl-up 260ms ease-out both}
`

/** Lucide 0.460 icon nodes, copied in so the demo needs no icon package. */
export const NL_ICONS: Record<string, [string, Record<string, string>][]> = {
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
