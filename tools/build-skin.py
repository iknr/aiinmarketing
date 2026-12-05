#!/usr/bin/env python3
"""Builds wp-content/uploads/elementor/css/aim-v1.css, the shared v1 design skin (soft bento look).
Loaded LAST on every page; it only restyles, never changes content. Run: python3 tools/build-skin.py"""
import re,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSSD=ROOT+'/wp-content/uploads/elementor/css/'
cards=[l.strip() for l in open(''+ROOT+'/tools/skin-cards.txt') if l.strip()]
smalls=[l.strip() for l in open(''+ROOT+'/tools/skin-smalls.txt') if l.strip()]
def pre(s): return s if s.startswith(('html body','body[')) else 'html body '+s
cardsel=',\n'.join(pre(s) for s in cards)
dark=['.am-lp .amx-dark','.rvb-score']
css=r'''/* AIM v1 skin 1.0.0: soft bento design language, shared by every page. Restyle only, no content.
   Palette: ink #111827, blue #0b4fd6, sun #ffd43b, white, mist; leaf green and coral red as small accents. */
:root{--wrap:1640px;--v1-w:min(1640px,calc(100vw - 64px));--v1-ink:#111827;--v1-blue:#0b4fd6;--v1-blue2:#2563eb;--v1-sky:#e8efff;--v1-sun:#ffd43b;--v1-mist:#f3f5fa;--v1-line:#e5e9f2;--v1-mute:#5b6476;--v1-leaf:#15803d;--v1-leaft:#e9f8ef;--v1-coral:#d92d20;--v1-coralt:#fdeeec;--v1-r:26px;--v1-acc:var(--v1-blue);--v1-acct:var(--v1-sky)}
body[data-v1="city"]{--v1-acc:#15803d;--v1-acct:#e9f8ef}
body[data-v1="blog"]{--v1-acc:#d92d20;--v1-acct:#fdeeec}
body[data-v1="author"],body[data-v1="about"]{--v1-acc:#111827;--v1-acct:#fff6cf}
body{background:var(--v1-mist)!important}
/* top progress bar (added by aim-v1.js) */
.v1-progress{position:fixed;inset:0 0 auto 0;height:4px;z-index:9999;background:linear-gradient(90deg,var(--v1-blue),var(--v1-sun));transform-origin:0 50%;transform:scaleX(0);pointer-events:none}
/* sections: mist and white bands instead of cream and tan */
html body .am-sec,html body .cv-sec,html body .aimb-main,html body .ab-sec{background:transparent!important}
html body .am-sec--alt{background:#fff!important;border-radius:44px;width:min(calc(var(--v1-w) + 40px),calc(100% - 20px))!important;max-width:none!important;margin:14px auto!important;box-sizing:border-box}
html body .am-sec,html body .cv-sec{padding-top:clamp(40px,5vw,72px)!important;padding-bottom:clamp(40px,5vw,72px)!important}
/* headings and eyebrows */
html body .am-eyebrow,html body .aimb-kicker{background:var(--v1-sun)!important;color:var(--v1-ink)!important;border:0!important;box-shadow:none!important;border-radius:999px!important}
html body .am-sec h2,html body .cv-sec h2,html body .aimb-article h2{letter-spacing:-.03em;line-height:1.08}
html body .cv-v2 .cv-sec h2::after{display:none!important}
/* every card: soft border, soft shadow, no hard offset shadow */
'''+cardsel+r'''{border:1px solid var(--v1-line)!important;box-shadow:0 1px 0 rgba(17,24,39,.03),0 22px 44px -32px rgba(17,24,39,.4)!important;border-radius:var(--v1-r)!important;transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .25s}
'''+',\n'.join(pre(s) for s in smalls)+r'''{box-shadow:none!important}
html body :is(.am-card,.cv-q,.rvw-c,.aimp-card,.amx-feat-card,.pj-c,.tr-c,.cv-s-plan li,.cv-s-projects li,.ab-card,.ab-tcard,.aimb-pcard,.au-fc,.cv-facts li,.md-c,.lab-b,.ak-c,.ac-c,.pp-c,.pl-c,.ph-c):hover{transform:translateY(-4px);box-shadow:0 30px 56px -34px rgba(17,24,39,.5)!important;border-color:#cdd6ea!important}
/* tinted tiles: rotate soft tints so rows do not look cloned */
html body :is(.cv-s-plan,.cv-s-projects,.cv-s-how-we-teach,.cv-s-what-you-build) ul li:nth-child(4n+1){background:#fff!important}
html body :is(.cv-s-plan,.cv-s-projects,.cv-s-how-we-teach,.cv-s-what-you-build) ul li:nth-child(4n+2){background:var(--v1-sky)!important}
html body :is(.cv-s-plan,.cv-s-projects,.cv-s-how-we-teach,.cv-s-what-you-build) ul li:nth-child(4n+3){background:#fff6cf!important}
html body :is(.cv-s-plan,.cv-s-projects,.cv-s-how-we-teach,.cv-s-what-you-build) ul li:nth-child(4n){background:var(--v1-leaft)!important}
/* hero */
html body .amx-hero,html body .cv-hero,html body .aimb-band,html body .ab-hero{background:transparent!important}
html body .amx-hero .am-wrap,html body .cv-hero-in,html body .aimb-bandin{position:relative;background:#fff!important;border:1px solid var(--v1-line)!important;border-radius:38px!important;box-shadow:none!important;overflow:hidden}
html body .amx-hero .am-wrap:before,html body .cv-hero-in:before,html body .aimb-bandin:before{content:"";position:absolute;width:560px;height:560px;right:-200px;top:-240px;border-radius:50%;background:radial-gradient(circle,var(--v1-acct) 0,transparent 66%);pointer-events:none}
html body .cv-hero{padding:18px 0 0!important;border:0!important}
html body .cv-fee-row{grid-template-columns:repeat(auto-fit,minmax(120px,1fr))!important}html body .cv-fee-row b{font-size:clamp(22px,2vw,30px)!important}html body .cv-fee-row div{min-width:0}
html body .cv-hero-in{padding:clamp(28px,4vw,56px)!important;margin-left:auto;margin-right:auto}
html body .amx-hero .amx-hl{background:linear-gradient(transparent 62%,var(--v1-sun) 62%)!important;border-radius:6px}
/* fee card: dark tile with a sun glow */
html body :is(.amh-fee,.cv-fee){background:var(--v1-ink)!important;color:#fff!important;border:0!important;position:relative;overflow:hidden}
html body :is(.amh-fee,.cv-fee) :is(h2,h3,p,li,span,small,strong,div){color:inherit}
html body :is(.amh-fee,.cv-fee):after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;right:-90px;bottom:-130px;background:radial-gradient(circle,rgba(255,212,59,.35),transparent 70%);pointer-events:none}
html body .cv-fee-row div{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.14)!important;color:#fff!important}
html body .cv-fee-row div:first-child{background:var(--v1-sun)!important;color:var(--v1-ink)!important;border-color:var(--v1-sun)!important}
/* buttons */
html body :is(.am-btn-primary,.aimb-btn,.cv-btn,.amh-btn,.aimp-mag button,.elementor-button,.aimh-apply){border-radius:16px!important;box-shadow:0 12px 26px -10px rgba(11,79,214,.55)!important;border:0!important;transition:transform .25s,box-shadow .25s!important}
html body :is(.am-btn-primary,.aimb-btn,.cv-btn,.amh-btn,.aimp-mag button,.elementor-button,.aimh-apply):hover{transform:translateY(-2px)!important;box-shadow:0 18px 30px -10px rgba(11,79,214,.6)!important}
html body .am-btn-ghost{border:1px solid var(--v1-line)!important;box-shadow:none!important;border-radius:16px!important;background:#fff!important}
html body :is(.amx-tabbar button,.tk-tabs button,.lab-tabs button,.fq-tabs button,.md-list button){border-radius:14px!important;box-shadow:none!important;border:1px solid var(--v1-line)!important;background:#fff!important;transition:background .2s,transform .2s}
html body :is(.amx-tabbar button,.tk-tabs button,.lab-tabs button,.fq-tabs button,.md-list button):is([aria-selected="true"],.is-on,.on){background:var(--v1-ink)!important;color:#fff!important;border-color:var(--v1-ink)!important}
html body :is(.amx-tabbar button,.tk-tabs button,.lab-tabs button,.fq-tabs button,.md-list button):is([aria-selected="true"],.is-on,.on) :is(small,span,b,i,em){color:#fff!important;opacity:1!important}
/* tables */
html body :is(.amx-tablewrap,.aimb-tablewrap){overflow:hidden;background:#fff!important}
html body :is(.amx-tablewrap,.aimb-tablewrap) th{background:var(--v1-mist)!important}
html body :is(.aimb-hot,.amx-us) td{background:#fff6cf!important}
/* header: frosted, no thick rule */
html body .aimh-header,html body .am-header,html body header.am-nav{background:rgba(255,255,255,.92)!important;backdrop-filter:blur(14px);border-bottom:1px solid var(--v1-line)!important;box-shadow:none!important}
html body .aimh-top{background:var(--v1-ink)!important}
html body :is(.aimh-mark,.am-aim-mark){border-radius:12px!important;box-shadow:none!important}
html body .aimh-ddp,html body .am-ddp{border-radius:20px!important;border:1px solid var(--v1-line)!important;box-shadow:0 30px 60px -30px rgba(17,24,39,.4)!important}
/* dark bands */
html body :is(.am-band--dark,.am-sec--dark,.cv-s-syllabus){border-radius:44px}
html body #fees-market{width:min(calc(var(--v1-w) + 40px),calc(100% - 20px))!important;max-width:none!important;margin:14px auto!important;box-sizing:border-box;border-radius:44px!important;overflow:hidden}
/* tool strip and marquee */
html body .amx-toolstrip{background:transparent!important;border:0!important}
html body .amx-marquee,html body .amx-toolstrip .amx-marquee{background:#fff;border:1px solid var(--v1-line);border-radius:22px}
/* reviews */
html body .rvw-c{background:#fff!important}
html body .rvw-av{border-radius:14px!important}
/* blog article body */
html body .aimb-article{background:transparent!important}
html body .aimb-article blockquote,html body .aimb-takeaways{background:#fff!important;border-left:0!important;border-radius:var(--v1-r)!important}
html body .aimb-takeaways{background:var(--v1-leaft)!important;border:0!important}
html body .aimb-toc{background:#fff!important;border:1px solid var(--v1-line)!important;border-radius:var(--v1-r)!important}
html body .aimb-cta,html body .cv-cta,html body .am-finalcta{background:linear-gradient(140deg,#0b4fd6,#2b6bff)!important;color:#fff!important;border:0!important;border-radius:38px!important}
html body :is(.aimb-cta,.cv-cta,.am-finalcta) :is(h2,h3,p,li,span){color:#fff!important}
html body :is(.aimb-cta,.cv-cta,.am-finalcta) a:not([class*="btn"]){color:var(--v1-sun)!important}
html body :is(.aimb-cta,.cv-cta,.am-finalcta) :is(.am-btn-primary,.aimb-btn,.cv-btn){background:var(--v1-sun)!important;color:var(--v1-ink)!important;box-shadow:0 12px 26px -10px rgba(0,0,0,.35)!important}
/* authors, footer */
html body .aimb-authors{background:#fff;border:1px solid var(--v1-line);border-radius:38px;padding:clamp(22px,3vw,40px)}
html body .aimb-footer{background:var(--v1-ink)!important;border-radius:44px 44px 0 0;margin-top:30px}
html body .aimb-footer{border:0!important;color:rgba(255,255,255,.72)!important}
html body .aimb-footer :is(p,span,li,small,label){color:rgba(255,255,255,.72)!important}
html body .aimb-footer a{color:#fff!important}
html body .aimb-footer a:hover{color:var(--v1-sun)!important}
html body .aimb-footer :is(strong,h3,h4){color:var(--v1-sun)!important}
html body .aimb-footer .aimb-mark{background:var(--v1-sun)!important;color:var(--v1-ink)!important;border:0!important}
html body .aimb-footer :is(input,textarea,select){background:rgba(255,255,255,.08)!important;color:#fff!important;border:1px solid rgba(255,255,255,.25)!important;border-radius:14px!important}
html body .aimb-footer :is(input,textarea)::placeholder{color:rgba(255,255,255,.55)!important}
html body .aimb-footer :is(button,.aimb-btn){background:var(--v1-sun)!important;color:var(--v1-ink)!important;border-radius:14px!important}
/* FAQ and details */
html body :is(.fq-d,.cv-q,details){transition:background .25s}
html body :is(.fq-d,.cv-q)[open]{background:#fff!important;border-color:#cdd6ea!important}

/* home page specifics (id-based rules in post-622.css need matching weight) */
html body .am-lp{background:transparent!important}
html body .am-lp .am-sec.am-sec--alt,html body .cv-v2 .am-sec.am-sec--alt{background:#fff!important}
html body .am-lp .am-sec:not(.am-sec--alt):not(.am-pay):not(.am-finalcta){background:transparent!important}
html body .elementor-622 .am-lp :is(.tk-tabs,.md-list,.lab-tabs,.fq-tabs) button{border:1px solid var(--v1-line)!important;box-shadow:0 8px 18px -14px rgba(17,24,39,.4)!important;border-radius:16px!important}
html body .elementor-622 .am-lp #three-tracks .tk-A .tk-tabs button{border-top:5px solid var(--c)!important}
html body .elementor-622 .am-lp :is(.tk-tabs,.md-list,.lab-tabs,.fq-tabs) button:is(.is-on,[aria-selected="true"]){box-shadow:0 14px 26px -12px rgba(17,24,39,.55)!important}
html body .elementor-622 .am-lp :is(.tk-tabs,.md-list,.lab-tabs,.fq-tabs) button:not(.is-on):not(.on):not([aria-selected="true"]){background:#fff!important;color:var(--v1-ink)!important}
html body .elementor-622 .am-lp :is(.tk-tabs,.md-list,.lab-tabs,.fq-tabs) button:is(.is-on,.on,[aria-selected="true"]){background:var(--c,var(--v1-ink))!important;color:#fff!important;border-color:var(--c,var(--v1-ink))!important}
html body .elementor-622 .am-lp :is(.tk-tabs,.md-list,.lab-tabs,.fq-tabs) button:is(.is-on,.on,[aria-selected="true"]) :is(small,span,b,i,em){color:#fff!important;opacity:1!important}
html body .elementor-622 .am-lp #three-tracks .tk-A .tk-ul,html body .elementor-622 .am-lp #apply-steps .st-n,html body .elementor-622 .am-lp .amx-spec{border:1px solid var(--v1-line)!important;box-shadow:none!important}
html body .am-chip,html body .md-chips span,html body .amx-chip{border:1px solid var(--v1-line)!important;box-shadow:none!important}
html body :is(#inside,#ask,#phases,#curriculum,#compare,#prep,#popular-courses,#faq){background:#fff!important}
html body :is(#ai-lab,#three-tracks,#access,#tracks,#outcomes,#bonus,#trainers,#apply-steps,#featured-blogs){background:transparent!important}
html body :is(.au-stats li,.ab-stats li,.ab-tcard,.ab-row,.aimb-bface img){border:1px solid var(--v1-line)!important;border-radius:22px!important;background:#fff}
html body :is(.au-pubs,.au-more) summary,html body .aimb-pill,html body .au-side a{border:1px solid var(--v1-line)!important;box-shadow:none!important}
html body .cv-v2 table.amx-t .amx-hl,html body .cv-v2 table.amx-t thead .amx-hl{border-left:0!important;border-right:0!important;box-shadow:none!important;border-radius:0!important}
html body .cv-v2 table.amx-t thead .amx-hl{border-radius:18px 18px 0 0!important}
html body .cv-sec h2::before{display:none!important}

/* full width: containers follow the screen up to 1440px instead of 1080 to 1180px */
html body .elementor-622,html body .am-lp,html body .cv-v2,html body .cv-page{--wrap:1640px!important}
html body :is(.am-wrap,.cv-in,.cv-crumbs,.aimp-inner,.aimh-nav,.aimb-nav,.aimb-gridwrap,.aimb-foot,.ab-in,.au-grid,.au-in,.au-stats,.ab-stats,.lg-wrap,.nf-in,.cv-s-trainers .cv-in,#programs-home .aimp-inner,#brochure .aimp-inner){max-width:var(--v1-w)!important}
html body :is(.cv-hero-in,.aimb-bandin){width:calc(100% - 32px)!important;max-width:var(--v1-w)!important;box-sizing:border-box}
html body :is(.cv-cta,.aimb-fw>.aimb-cta,.aimb-fw>.aimb-tablewrap,.aimb-fw>.aimb-trainers,.aimb-fw>.aimb-more-posts,.aimb-fw>.aimb-authors,.aimb-fw>.aimb-aprof,.aimb-fw>.aimb-bridge,.aimb-fw.ab-page>.aimb-cta,.aimb-fw.cv-page>.cv-cta){max-width:calc(var(--v1-w) - 40px)!important}
html body :is(.am-sec-head,.cv-v2 .am-sec-head){max-width:960px!important}
html body .cv-v2 .am-sec{padding-top:56px!important;padding-bottom:56px!important}
html body .cv-page :is(p,.aimb-lead):not(.cp-hint){max-width:min(1180px,100%)!important}
html body .aimb-rating a>span[aria-hidden]{color:#a66a00!important}
html body .cv-sec{padding-top:40px!important;padding-bottom:40px!important}
html body .cv-sec{padding-left:0!important;padding-right:0!important}
html body :is(.amx-tablewrap,.aimb-tablewrap,.cv-tablewrap) th:not(.amx-hl){color:var(--v1-ink)!important}

/* QA pass 2 */
html body .aimb-bridge:not(:has(h2,p,form,.aimp-mag)){display:none!important}
html body :is(.ab-hero,.au-hero){background:transparent!important;border-bottom:0!important}
html body :is(.aimh,.aimh-bar,header.aimh-wrap){background:rgba(255,255,255,.97)!important}
html body .elementor-622 .am-lp table.amx-t :is(th,td).amx-hl{border-left:0!important;border-right:0!important}
html body .elementor-622 .am-lp table.amx-t :is(th,td).amx-hl:not(th){border-left:3px solid var(--v1-sun)!important}
html body .ak-a{margin-top:12px!important}
html body .ak-c{align-content:start!important}
html body .au-sec{max-width:var(--v1-w)!important;width:calc(100% - 32px)!important;box-sizing:border-box}
html body .au-in{max-width:none!important}
@media(min-width:1100px){
html body .elementor-622 .am-lp .am-sec-head{max-width:none!important;display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:64px;align-items:end}
html body .elementor-622 .am-lp .am-sec-head .am-eyebrow{grid-column:1/-1;justify-self:start}
html body .elementor-622 .am-lp .am-sec-head h2{grid-column:1;max-width:none!important;margin:0!important}
html body .elementor-622 .am-lp .am-sec-head p{grid-column:2;max-width:640px!important;margin:0!important;padding-bottom:6px}
html body :is(.cv-sec .cv-in,.ab-sec .ab-in,.ab-sec>div):not(:has(> :not(h2):not(h3):not(p):not(ul:not([class])):not(ol:not([class])))):has(>h2+p){display:grid;grid-template-columns:minmax(260px,.75fr) minmax(0,1.75fr);column-gap:72px;align-items:start}
html body :is(.cv-sec .cv-in,.ab-sec .ab-in,.ab-sec>div):not(:has(> :not(h2):not(h3):not(p):not(ul:not([class])):not(ol:not([class])))):has(>h2+p)>h2{grid-column:1;grid-row:1/span 30;position:sticky;top:96px;margin:0!important;max-width:none!important}
html body :is(.cv-sec .cv-in,.ab-sec .ab-in,.ab-sec>div):not(:has(> :not(h2):not(h3):not(p):not(ul:not([class])):not(ol:not([class])))):has(>h2+p)>:not(h2){grid-column:2;max-width:860px!important}
}
html body :is(.cv-sec,.ab-sec) h2+p{margin-top:14px!important}

html body .aimh-header{background:#fff!important}
html body :is(main.aimb-main>section,main.aimb-main>article>section,.au-sec,.ab-sec){border-top-color:var(--v1-line)!important;border-bottom-color:var(--v1-line)!important}
@media(min-width:1100px){
html body :is(.ab-who,.ab-why) .ab-in{display:grid;grid-template-columns:minmax(260px,.75fr) minmax(0,1.75fr);column-gap:72px;align-items:start}
html body :is(.ab-who,.ab-why) .ab-in>h2{position:sticky;top:96px;margin:0!important}
html body :is(.ab-who,.ab-why) .ab-body{max-width:860px!important}
}

html body .au-sec.au-arts{max-width:none!important;width:100%!important;margin:0!important;padding-left:0!important;padding-right:0!important}
html body .au-sec.au-arts>.au-in{max-width:var(--v1-w)!important;margin:0 auto!important;padding:0 20px;box-sizing:border-box}

html body :is(.aimb-bandin,.cv-hero-in,.ab-hero-in,.au-hero-in){isolation:isolate}
html body :is(.aimb-bandin,.cv-hero-in,.ab-hero-in,.au-hero-in)::before{z-index:-1!important;pointer-events:none}
html body :is(.cv-hero,.aimb-band) h1{overflow-wrap:break-word;hyphens:manual}
html body :is(.cv-hero-in,.cv-hero-copy,.cv-hero-in>*){min-width:0}
/* scroll reveal (class added by aim-v1.js; disabled when motion is reduced) */
.v1-rv{opacity:0;transform:translateY(26px);transition:opacity .75s cubic-bezier(.2,.7,.2,1) var(--v1-d,0ms),transform .75s cubic-bezier(.2,.7,.2,1) var(--v1-d,0ms)}
.v1-rv.v1-in{opacity:1;transform:none}
/* stacking cards: JS adds .v1-stack to a list; each card sticks and scales as the next one slides over it */
.v1-stack{display:block!important}
.v1-stack>*{position:sticky!important;top:calc(92px + var(--v1-i,0)*14px);margin-bottom:22px!important;transform-origin:50% 0;transform:scale(var(--v1-s,1));filter:brightness(var(--v1-b,1));will-change:transform}
.v1-stack>*:hover{transform:scale(var(--v1-s,1))!important}
/* cursor-follow glow on big tiles */
html body :is(.am-card,.cv-fee,.ab-card,.aimp-card):before{background-image:radial-gradient(420px circle at var(--mx,-999px) var(--my,-999px),rgba(11,79,214,.07),transparent 60%)}
@media (max-width:760px){html body .am-sec--alt,html body #fees-market{width:calc(100% - 12px)!important;border-radius:28px}html body .cv-hero-in,html body .aimb-bandin{border-radius:26px!important}html body .amx-hero .am-wrap{border-radius:26px!important}.v1-stack>*{position:relative!important;top:auto!important;transform:none!important;filter:none!important}}
@media (prefers-reduced-motion:reduce){.v1-rv{opacity:1;transform:none;transition:none}.v1-stack>*{position:relative!important;transform:none!important;filter:none!important}}
'''
open(CSSD+'aim-v1.css','w').write(css)
print('aim-v1.css',len(css))
