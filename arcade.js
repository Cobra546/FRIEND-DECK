(() => {
const app=document.getElementById('app');if(!app||document.getElementById('arcadeHub'))return;
const maxKillers=n=>n>=20?5:n>=17?4:Math.max(1,Math.min(3,n-3));
const games=[['two_truths','🤥','Two Truths & One Lie',3,15],['scrabble','🟩','Scrabble',2,4],['trivia_battle','🧠','Trivia Battle',2,15],['spyfall','🕵️','Spyfall',3,15],['burning_bridges','🔥','Burning Bridges',5,15],['guess_the_facts','✦','Guess the Facts',3,10],['collect_fruits','🍉','Collect Fruits',4,20],['imposter','🕵️','Who Is the Imposter',4,14],['mafia','🌙','Who Is Mafia',5,20],['draw_guess','🎨','Draw & Guess',2,15],['truth_dare','🍾','Truth or Dare',4,20]];
const css=document.createElement('style');css.textContent=`
#arcadeHub{--deck-ink:#24222a;--deck-muted:#77717d}
#arcadeHub .deck-hero{position:relative;overflow:hidden;border-radius:28px;padding:34px 30px 30px;background:linear-gradient(135deg,#211e2b 0%,#34283d 55%,#56374e 100%);color:#fff;margin:28px 0 25px;box-shadow:0 22px 50px #30223825}
#arcadeHub .deck-hero:before,#arcadeHub .deck-hero:after{content:"";position:absolute;border:1px solid #ffffff24;border-radius:50%;pointer-events:none}
#arcadeHub .deck-hero:before{width:330px;height:330px;right:-90px;top:-170px}
#arcadeHub .deck-hero:after{width:240px;height:240px;right:35px;bottom:-190px}
#arcadeHub .deck-kicker{font-size:10px;letter-spacing:.22em;font-weight:800;color:#eac5d9}
#arcadeHub .deck-hero h1{font-size:clamp(38px,6vw,64px);max-width:580px;margin:13px 0 10px;color:#fff}
#arcadeHub .deck-hero h1 em{color:#ffc4d7}
#arcadeHub .deck-hero p{max-width:490px;color:#e5dce7;font-size:14px;line-height:1.7;margin:0}
#arcadeHub .deck-preview{position:relative;min-height:210px;margin:25px 0 5px;display:flex;align-items:center;justify-content:center;gap:12px}
#arcadeHub .flash-card{position:relative;width:min(31%,205px);min-height:165px;padding:17px 15px;border-radius:7px;color:#28232a;box-shadow:0 12px 28px #120d1a55;display:flex;flex-direction:column;justify-content:space-between}
#arcadeHub .flash-card:nth-child(1){background:#ffe78c;transform:rotate(-8deg) translateY(8px)}
#arcadeHub .flash-card:nth-child(2){background:#ffc3d2;transform:rotate(4deg) translateY(-7px);z-index:2}
#arcadeHub .flash-card:nth-child(3){background:#b8e2f4;transform:rotate(9deg) translateY(10px)}
#arcadeHub .flash-card small{font-size:9px;font-weight:800;letter-spacing:.14em;opacity:.62}
#arcadeHub .flash-card b{font:600 16px/1.25 Fredoka,sans-serif;margin:13px 0}
#arcadeHub .flash-card span{font-size:9px;font-weight:800;opacity:.58;text-align:right}
#arcadeHub .deck-chits{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:13px}
#arcadeHub .deck-chit{background:#ffffff18;border:1px dashed #ffffff65;color:#fff;border-radius:30px;padding:8px 13px;font-size:10px;font-weight:800;letter-spacing:.04em;transform:rotate(var(--tilt))}
#arcadeHub .deck-section-head{text-align:center;margin:34px 0 12px}
#arcadeHub .deck-section-head .eyebrow{color:#9a8296}
#arcadeHub .deck-section-head h2{font-size:30px;margin:8px 0}
#arcadeHub .deck-section-head p{font-size:12px;color:#81796d}
#arcadeHub .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:14px;margin:20px 0 34px}
#arcadeHub .card{position:relative;overflow:hidden;background:#fff;border:1px solid #e9e1d3;border-radius:18px;padding:19px;display:flex;flex-direction:column;min-height:215px;box-shadow:0 8px 22px #3325150b;transition:transform .2s,box-shadow .2s}
#arcadeHub .card:hover{transform:translateY(-4px);box-shadow:0 15px 30px #33251516}
#arcadeHub .card .game-icon{width:48px;height:48px;border-radius:15px;background:#f7edf4;display:grid;place-items:center;font-size:27px}
#arcadeHub .card h2{font-size:21px;margin:12px 0 8px}
#arcadeHub .card p{font-size:12px;color:#81796d;flex:1;line-height:1.6;margin-bottom:14px}
#arcadeHub .how-to-btn{align-self:flex-start;border:0;background:#f5edf7;color:#76518a;border-radius:9px;padding:8px 11px;margin:0 0 11px;font:800 10px 'DM Sans';cursor:pointer}
#arcadeHub .how-to-btn:hover{background:#eadcf1}
.fd-guide-overlay{position:fixed;inset:0;z-index:100000;background:#211a2dcc;display:grid;place-items:center;padding:16px}
.fd-guide-dialog{position:relative;width:min(100%,520px);max-height:86vh;overflow:auto;background:#fffaf1;color:#28232a;border:1px solid #eadfce;border-radius:22px;padding:25px;box-shadow:0 24px 70px #100b1680}
.fd-guide-dialog h2{font:700 29px Fredoka,sans-serif;margin:7px 38px 8px 0}
.fd-guide-dialog .guide-kicker{font-size:9px;letter-spacing:.18em;font-weight:900;color:#946c9b}
.fd-guide-dialog .guide-intro,.fd-guide-dialog .guide-win{font-size:12px;line-height:1.7;color:#756d65}
.fd-guide-dialog ol{padding-left:22px;margin:16px 0}
.fd-guide-dialog li{font-size:13px;line-height:1.65;padding:0 0 10px 4px}
.fd-guide-dialog li::marker{font-weight:900;color:#9869ad}
.fd-guide-dialog .guide-win{background:#f2eaf6;border-radius:12px;padding:12px;margin:14px 0}
.fd-guide-dialog .guide-close-x{position:absolute;right:17px;top:15px;border:0;background:#f1e9f2;color:#60486b;border-radius:50%;width:34px;height:34px;font-size:21px;cursor:pointer}
.fd-guide-dialog .guide-done{width:100%;background:#28232a;color:#fff;border:0;border-radius:11px;padding:13px;font-weight:800;cursor:pointer}
#arcadeHub .card small{font-size:10px;color:#888;margin:0 0 12px}
#arcadeHub .card .open-game{width:100%;justify-content:space-between;background:#27232d;color:#fff}
#arcadeHub .arcHead{text-align:center;padding:20px 0}
#arcadeHub .arcHead h1{font-size:clamp(38px,6vw,60px)}
 
#arcadePlay .fruit-chit-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:13px;margin:20px 0} 
#arcadePlay .fruit-chit{min-height:132px;border:2px solid #d8c9e7;border-radius:18px;background:linear-gradient(145deg,#f7efff,#e8dcf5);color:#30243b;display:flex;align-items:center;justify-content:center;padding:12px;box-shadow:0 5px 0 #cbb9dc;cursor:pointer;transition:transform .15s,box-shadow .15s} 
#arcadePlay .fruit-chit:active{transform:translateY(2px);box-shadow:0 2px 0 #cbb9dc} 
#arcadePlay .fruit-chit.selected{outline:4px solid #8d55ba;background:#f1e4ff} 
#arcadePlay .fruit-chit-cover,#arcadePlay .fruit-chit-face{display:flex;flex-direction:column;align-items:center;gap:8px} 
#arcadePlay [hidden]{display:none!important} 
#arcadePlay .fruit-chit-cover{font-size:38px} 
#arcadePlay .fruit-chit-face strong{font-size:54px;line-height:1.1} 
#arcadePlay .fruit-chit-face small,#arcadePlay .fruit-chit-cover small{font-size:14px;font-weight:700} 
#arcadePlay .private-flip-card{width:min(100%,360px);min-height:190px;margin:18px auto!important;border:3px solid #9b6ac0;border-radius:22px;background:linear-gradient(145deg,#30243b,#5e3c79);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 0 #d8c5e8;cursor:pointer;padding:20px} 
#arcadePlay .private-card-back,#arcadePlay .private-card-secret{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:52px;font-weight:900;text-align:center} 
#arcadePlay .private-card-back small{font-size:13px;letter-spacing:.12em} 
#arcadePlay .private-card-secret{font-size:30px;min-height:120px} 
#arcadePlay .private-flip-card.is-revealed{background:linear-gradient(145deg,#f2e5ff,#fff7e9);color:#30243b;border-color:#9b6ac0} 
#arcadePlay [hidden]{display:none!important} 
#arcadePlay .offline-turn-banner{margin:0 auto 18px;max-width:560px;padding:15px 18px;border:2px solid #9b6ac0;border-radius:18px;background:linear-gradient(135deg,#f3e7ff,#fff8ed);box-shadow:0 5px 0 #d8c5e8;text-align:center} 
#arcadePlay .offline-turn-banner span{display:block;font-size:11px;font-weight:900;letter-spacing:.16em;color:#80509f;margin-bottom:5px} 
#arcadePlay .offline-turn-banner strong{display:block;font-size:clamp(24px,6vw,34px);line-height:1.15;color:#2c2334;overflow-wrap:anywhere}
#arcadePlay .burn-player-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0}
#arcadePlay .burn-player-card{padding:16px 10px;border:2px solid #cbb3df;border-radius:17px;background:linear-gradient(145deg,#f4eaff,#fff8ed);text-align:center;min-width:0;box-shadow:0 4px 0 #e0d2eb}
#arcadePlay .burn-player-card.target{border-color:#e4b8c8;background:linear-gradient(145deg,#fff0f5,#fff8ed)}
#arcadePlay .burn-player-card small{display:block;font-size:10px;letter-spacing:.1em;font-weight:900;color:#80509f;margin-bottom:7px}
#arcadePlay .burn-player-card strong{display:block;font-size:clamp(21px,5.5vw,30px);line-height:1.15;overflow-wrap:anywhere;color:#30243b}
@media(max-width:380px){#arcadePlay .burn-player-grid{grid-template-columns:1fr}} 
#arcadePlay .arcHead.turn-active h1{font-size:clamp(25px,5vw,38px);margin:4px 0} 
#arcadePlay{max-width:720px;margin:auto}
#arcadePlay .box{background:#fff;border:1px solid #e9e1d3;border-radius:16px;padding:20px;margin:14px 0}
#arcadePlay button{margin:4px}
#arcadePlay input,#arcadePlay textarea{width:100%;padding:12px;border:1px solid #e9e1d3;border-radius:10px;font:inherit}
#arcadePlay .choice{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
#arcadePlay .choice button{padding:12px;border:1px solid #e9e1d3;border-radius:10px;background:#fffaf1;font-weight:700}
#arcadePlay .secret{padding:25px;background:#fff0c5;text-align:center;border-radius:12px;font:700 28px Fredoka;margin:12px 0}
#arcadePlay .muted{font-size:12px;color:#81796d;line-height:1.6}
#arcadePlay .result{padding:13px;background:#eaf4e8;border-radius:10px;margin:8px 0;text-align:center;font-weight:700}
#arcadePlay .players{display:grid;gap:7px}
#arcadePlay .players div{padding:10px;background:#fffaf1;border-radius:9px}
#arcadePlay .setup-player-list{display:grid;gap:9px;margin:16px 0}
#arcadePlay .setup-player-row{display:flex;align-items:center;gap:11px;padding:10px 12px!important;border:1px solid #e8d9f1;background:linear-gradient(110deg,#fbf6ff,#fff8f5)!important;border-radius:15px!important;min-width:0;box-shadow:0 3px 0 #eee4f3}
#arcadePlay .setup-player-number{flex:0 0 30px;width:30px;height:30px;display:grid;place-items:center;border-radius:10px;background:#eadcf6;color:#75449a;font-size:12px;font-weight:900}
#arcadePlay .setup-player-name{flex:1;min-width:0;font-weight:800;color:#33263d;overflow-wrap:anywhere}
#arcadePlay .player-remove-btn{flex:0 0 auto;margin:0!important;padding:7px 10px!important;border:1px solid #f0cbd7!important;border-radius:999px!important;background:#fff0f4!important;color:#a34462!important;font-size:11px!important;font-weight:800!important;line-height:1.1;box-shadow:none!important}
#arcadePlay .player-remove-btn:active{transform:scale(.96);background:#ffe2eb!important}
#arcadePlay .mode-wrap{max-width:560px;margin:0 auto}
#arcadePlay .mode-card{background:#fff;border:1px solid #e9e1d3;border-radius:22px;padding:22px;box-shadow:0 14px 34px #33251510}
#arcadePlay .mode-card h2{margin:4px 0 7px}
#arcadePlay .mode-card>p{font-size:12px;color:#81796d;line-height:1.6}
#arcadePlay .mode-name{margin:15px 0 12px}
#arcadePlay .mode-actions{display:grid;gap:9px}
#arcadePlay .mode-actions .btn{width:100%;margin:0;min-height:48px}
#arcadePlay .join-row{display:grid;grid-template-columns:1fr auto;gap:8px}
#arcadePlay .join-row .btn{width:auto}
#arcadePlay .mode-divider{display:flex;align-items:center;gap:10px;color:#aaa;font-size:9px;letter-spacing:.14em;font-weight:800;margin:4px 0}
#arcadePlay .mode-divider:before,#arcadePlay .mode-divider:after{content:"";height:1px;background:#eee6dc;flex:1}
#arcadePlay .mode-offline{background:#f5f0e7;color:#29242d}
.fire-pop{animation:arcFire .8s ease 2}
 #arcadePlay .coin-stage{text-align:center;padding:14px 0 8px}
 #arcadePlay .coin{width:112px;height:112px;margin:8px auto 14px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 32% 28%,#fff2b4 0 8%,#e9b84d 35%,#a86d1c 100%);border:7px double #8b5b18;color:#58370e;font:800 17px Fredoka,sans-serif;box-shadow:0 9px 0 #8b5b1844,0 15px 24px #33251525;backface-visibility:hidden}
 #arcadePlay .coin.is-flipping{animation:coinSpin 1.2s cubic-bezier(.2,.75,.25,1) both}
 #arcadePlay .coin.coin-landed{transform:rotateY(0);font-size:14px;letter-spacing:.04em}
 @keyframes coinSpin{0%{transform:rotateY(0) translateY(0) scale(1)}25%{transform:rotateY(360deg) translateY(-24px) scale(1.08)}55%{transform:rotateY(900deg) translateY(-8px) scale(1.04)}100%{transform:rotateY(1440deg) translateY(0) scale(1)}}
@keyframes arcFire{0%,100%{transform:scale(1)}50%{transform:scale(1.06);background:#ffe0c2;box-shadow:0 0 0 8px #ffb26a44}}
.arcade-chat{max-height:180px;overflow:auto;background:#faf7f0;padding:10px;border-radius:10px;font-size:12px}
@media(max-width:600px){#arcadeHub .deck-hero{padding:27px 18px;border-radius:20px;margin-top:18px}#arcadeHub .deck-preview{min-height:180px;gap:5px}#arcadeHub .flash-card{width:32%;min-height:142px;padding:12px 10px}#arcadeHub .flash-card b{font-size:13px}#arcadeHub .deck-chit{font-size:9px;padding:7px 10px}#arcadeHub .cards{grid-template-columns:1fr 1fr;gap:10px}#arcadeHub .card{padding:14px;min-height:225px}#arcadeHub .card h2{font-size:18px}#arcadeHub .card p{font-size:11px}#arcadePlay .mode-card{padding:17px}#arcadePlay .join-row{grid-template-columns:1fr}#arcadePlay .join-row .btn{width:100%}}
@media(max-width:380px){#arcadeHub .cards{grid-template-columns:1fr}#arcadeHub .flash-card{min-height:128px}#arcadeHub .flash-card b{font-size:12px}}
`;css.textContent+=` 
#arcadePlay .draw-canvas{display:block;width:100%;height:auto;aspect-ratio:4/3;background:#fff;border:2px solid #e6d9eb;border-radius:16px;touch-action:none;cursor:crosshair;box-shadow:0 5px 0 #eee5f1} 
#arcadePlay .draw-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0} 
#arcadePlay .draw-tools button{border:1px solid #e7ddea;background:#fff;border-radius:10px;padding:9px 12px} 
#arcadePlay .draw-tools button.active{outline:2px solid #9363b5;background:#f4eaff} 
#arcadePlay .draw-word-choice{width:100%;padding:14px!important;border:1px solid #e8d9f1!important;border-radius:13px!important;background:#fff!important;font-weight:800} 
#arcadePlay .draw-guess-row{display:grid;grid-template-columns:1fr auto;gap:8px} 
#arcadePlay .draw-guess-row button{margin:0}
#arcadePlay .room-code-share{margin:12px 0 18px;padding:18px 14px;border:2px solid #d9c6e8;border-radius:18px;background:linear-gradient(135deg,#f4eaff,#fff8ed);text-align:center;box-shadow:0 5px 0 #e6d9ef}
#arcadePlay .room-code-share small{display:block;font-size:10px;letter-spacing:.18em;font-weight:900;color:#80509f;margin-bottom:7px}
#arcadePlay .room-code-share strong{display:block;font:700 clamp(36px,10vw,48px) Fredoka,sans-serif;letter-spacing:.18em;line-height:1.2;color:#30243b;overflow-wrap:anywhere}
#arcadePlay .room-code-share button{margin:12px 0 0!important;padding:10px 20px!important;border:0;border-radius:999px;background:#30243b;color:white;font-weight:800}
`;css.textContent+="\n#arcadePlay .sc-board{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:2px;background:#245b3b;padding:6px;border:5px solid #17452c;border-radius:8px;max-width:620px;margin:12px auto;aspect-ratio:1}\n#arcadePlay .sc-square{min-width:0;min-height:0;margin:0!important;padding:0!important;border:1px solid #8ab09a;border-radius:2px;background:#d7e6d4;color:#163b28;font-size:clamp(7px,1.7vw,13px);font-weight:900;display:grid;place-items:center}\n#arcadePlay .sc-square.tw{background:#bd5555;color:white}#arcadePlay .sc-square.dw{background:#e7a1a8;color:#54202a}#arcadePlay .sc-square.tl{background:#397bb5;color:white}#arcadePlay .sc-square.dl{background:#9bc9df;color:#14384b}\n#arcadePlay .sc-square.center-star{background:#e7a1a8;color:#54202a;font-size:clamp(11px,2.4vw,18px);text-shadow:0 1px 0 #fff8;border:2px solid #a95d69}\n#arcadePlay .sc-square.center-star:not(.occupied){position:relative;background:#ffe27a!important;color:#5d3b00!important;border:3px solid #9b6a12!important;box-shadow:inset 0 0 0 2px #fff0a8,0 0 0 1px #fff!important;font-size:0!important;text-shadow:none!important;font-weight:1000}#arcadePlay .sc-square.center-star:not(.occupied)::before{content:\"★\";display:block;font:1000 clamp(15px,4vw,25px)/1 Fredoka,sans-serif;color:#5d3b00!important;text-shadow:0 1px 0 #fff8;transform:translateY(-1px)}\n#arcadePlay .sc-square.occupied{background:#e8c98e;color:#382710;border:1px solid #9c773f;font:900 clamp(8px,1.7vw,14px) Fredoka}\n#arcadePlay .sc-rack{display:flex;justify-content:center;gap:5px;flex-wrap:wrap;padding:10px;background:#e9d8b3;border-radius:12px}\n#arcadePlay .sc-tile{position:relative;width:38px;height:43px!important;margin:0!important;padding:0!important;border:1px solid #aa8b56!important;border-radius:5px;background:linear-gradient(#fff0c9,#e3c58a);color:#382710;font:900 20px Fredoka;box-shadow:0 3px 0 #aa8b56}\n#arcadePlay .sc-tile small{position:absolute;right:3px;bottom:1px;font:700 8px 'DM Sans'}\n#arcadePlay .sc-tile.selected{outline:3px solid #7b4d9d;transform:translateY(-4px)}\n#arcadePlay .sc-scorebar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.sc-scorebar span{background:#f3eddf;padding:8px 11px;border-radius:9px;font-size:11px}\n#arcadePlay .sc-actions{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}\n.sc-rules-overlay{position:fixed;inset:0;z-index:100001;background:#161b18dd;display:grid;place-items:center;padding:16px}\n.sc-rules{width:min(100%,520px);max-height:88vh;overflow:auto;background:#f8f1df;border:5px solid #245b3b;border-radius:18px;padding:23px;color:#26382b;box-shadow:0 20px 60px #0008}\n.sc-rules h2{font:700 27px Fredoka}.sc-rules p{font-size:13px;line-height:1.6}\n#arcadePlay .truth-option{display:flex;flex-direction:column;gap:6px;width:100%;margin:6px 0!important;padding:14px!important;border:1px solid #e6d8eb!important;border-radius:12px!important;background:#fff!important;text-align:left}\n#arcadePlay .truth-turn-name{font:700 clamp(30px,7vw,44px)/1.1 Fredoka,sans-serif;color:#34233c;text-align:center;margin:8px 0 16px;overflow-wrap:anywhere}\n#arcadePlay .truth-author-label{text-align:center;font-size:10px;font-weight:900;letter-spacing:.12em;color:#8a718e;margin:8px 0 -5px}\n#arcadePlay .truth-write-row{padding:12px;border-radius:13px;margin:10px 0;border:2px solid}\n#arcadePlay .truth-write-row label{display:block;font-weight:900;font-size:11px;letter-spacing:.07em;margin-bottom:7px}\n#arcadePlay .truth-write-row input{width:100%;box-sizing:border-box;border:1px solid #cfcfcf;border-radius:9px;padding:12px;background:#fff;color:#24222a;font:500 14px 'DM Sans',sans-serif}\n#arcadePlay .truth-write-lie{background:#fff0f0;border-color:#dc4545}\n#arcadePlay .truth-write-lie label{color:#bd2525}\n#arcadePlay .truth-write-true{background:#effaf0;border-color:#42a65c}\n#arcadePlay .truth-write-true label{color:#24783a}\n#arcadePlay .truth-reveal{display:flex;align-items:flex-start;gap:12px;margin:8px 0!important;padding:13px!important;border-radius:11px!important}\n#arcadePlay .truth-reveal b{min-width:48px;font-size:11px;letter-spacing:.06em}\n#arcadePlay .truth-reveal span{font-size:13px;line-height:1.5;overflow-wrap:anywhere}\n#arcadePlay .truth-is-lie{background:#fff0f0!important;border:1px solid #dc4545!important;color:#a51f1f}\n#arcadePlay .truth-is-true{background:#effaf0!important;border:1px solid #42a65c!important;color:#206d34}\n\n#arcadePlay .truth-option span{font-size:12px;font-weight:500}\n";css.textContent+=`#arcadePlay .td-stage{text-align:center}#arcadePlay .td-wheel{position:relative;min-height:190px;margin:18px auto;border:8px solid #d8c5e8;border-radius:50%;background:conic-gradient(#f5e9ff 0 45deg,#fff5e9 45deg 90deg,#e7f3f5 90deg 135deg,#fce8ee 135deg 180deg,#f5e9ff 180deg 225deg,#fff5e9 225deg 270deg,#e7f3f5 270deg 315deg,#fce8ee 315deg);display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px;padding:25px;box-sizing:border-box;box-shadow:0 7px 0 #c7b3d8}#arcadePlay .td-name{background:#fff;border:1px solid #dfd0e8;border-radius:20px;padding:6px 9px;font-size:12px;font-weight:800}#arcadePlay .td-bottle{font-size:44px;margin:8px auto;filter:drop-shadow(0 5px 4px #0002)}#arcadePlay .td-picked{font-size:20px;margin:12px 0;color:#4b315c}#arcadePlay .td-card{min-height:100px;font-size:20px;font-weight:900;border:2px solid #d7c3e8!important;background:linear-gradient(145deg,#fff,#f4eaff)!important;border-radius:16px!important}#arcadePlay .td-prompt{margin:20px 0;padding:22px;border-radius:18px;background:linear-gradient(145deg,#f4eaff,#fff7ed);border:2px solid #d8c5e8}#arcadePlay .td-prompt small{font-weight:900;letter-spacing:.15em;color:#80509f}`;document.head.append(css);
const teasers=[['FUN FACT #01','I can name 20 footballers just by their clubs.','— ???'],['HOT TAKE #02','Pineapple belongs on pizza.','— ???'],['SECRET TALENT #03','I can recognise songs in two seconds.','— ???'],['PLOT TWIST #04','I have never watched a full horror movie.','— ???'],['RANDOM #05','I would choose a night drive over a party.','— ???'],['DID YOU KNOW #06','I once stayed awake for an entire movie marathon.','— ???']];
const flashPicks=[...teasers].sort(()=>Math.random()-.5).slice(0,3);
const chits=['WHO KNOWS WHO?','ONE SECRET','FIVE CLUES','MAKE YOUR GUESS','FRIEND GROUP CHAOS'].sort(()=>Math.random()-.5).slice(0,4);
const hub=document.createElement('section');hub.id='arcadeHub';hub.className='screen active';
hub.innerHTML='<div class="deck-hero"><div class="deck-kicker">✦ YOUR FRIEND GROUP, SHUFFLED ✦</div><h1>Welcome to <em>Friend Deck.</em></h1><p>Every friend has a plot twist. Pick a game, pass the secrets around, and find out who really knows the group.</p><div class="deck-preview">'+flashPicks.map((x)=>'<article class="flash-card"><small>'+x[0]+'</small><b>'+x[1]+'</b><span>'+x[2]+'</span></article>').join('')+'</div><div class="deck-chits">'+chits.map((x,i)=>'<span class="deck-chit" style="--tilt:'+((i%2?3:-3))+'deg">'+x+'</span>').join('')+'</div></div><div class="deck-section-head"><div class="eyebrow">PICK YOUR NEXT CHAOS</div><h2>Choose a game 🎴</h2><p>Open any game to choose how everyone plays.</p></div><div class="cards">'+games.map(g=>'<article class="card"><div class="game-icon">'+g[1]+'</div><h2>'+(g[0]==='guess_the_facts'?'Guess the Facts':g[2])+'</h2><p>'+ (g[0]==='guess_the_facts'?'Five anonymous facts. One mystery at a time. Can you guess who said that?':g[0]==='burning_bridges'?'Ask, choose, and let the coin decide what gets revealed.':g[0]==='collect_fruits'?'Collect matching fruit chits and complete your secret set.':g[0]==='imposter'?'Describe the secret without giving it away. Find the imposter.':g[0]==='mafia'?'Secret roles, night turns, discussion, and a group vote.':g[0]==='draw_guess'?'Draw a secret word on a shared canvas while friends race to guess.':g[0]==='two_truths'?'Share two truths and one lie. Friends vote to spot the lie.':g[0]==='scrabble'?'Build words on a classic green Scrabble board with premium scoring squares.':g[0]==='trivia_battle'?'Race to answer 10 multiplayer quiz questions.':'Find the Spy hiding among friends using a secret location.')+'</p><button type="button" class="how-to-btn" data-help="'+g[0]+'">How to play</button><small>'+g[3]+'–'+g[4]+' players · '+(['draw_guess','trivia_battle','spyfall'].includes(g[0])?'Online only':'Online & offline')+'</small><button type="button" class="btn open-game" data-game="'+g[0]+'">Open game <span>↗</span></button></article>').join('')+'</div><footer class="footer">SHUFFLE THE CARDS. REVEAL THE CHAOS. <span>✦</span></footer>';
const play=document.createElement('section');play.id='arcadePlay';play.className='screen';app.insertBefore(hub,app.firstChild);app.insertBefore(play,hub.nextSibling);document.getElementById('homeScreen').classList.remove('active');
let state=null;
 let triviaTimeoutKey="";
 let burnCoinKey='',burnCoinStartedAt=0;
 function coinMarkup(heads,flipping){return '<div class="coin-stage"><div class="coin '+(flipping?'is-flipping':'coin-landed')+'">'+(flipping?'🪙':(heads?'HEADS':'TAILS'))+'</div><p class="muted">'+(flipping?'Flipping the coin…':'Coin landed!')+'</p></div>'}
function show(id){app.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0)}
function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const gameGuides={
 two_truths:{title:"Two Truths & One Lie",intro:"Each player writes three statements: two true and one false. Everyone else tries to spot the lie.",steps:["Add 3–15 players. Pass the device to each player to write two true statements and one lie about themselves.","The statements are shuffled so the lie is not obvious from their position.","Each other player privately votes for the statement they think is false.","The answer is revealed after everyone votes. Correct guesses earn one point.","Repeat until every player has shared a set."],win:"The player with the most correct lie guesses wins."},
 scrabble:{title:"Scrabble",intro:"Build connected words on the classic 15×15 board and score points with letter values and premium squares.",steps:["Each player starts with seven random letter tiles.","The first word must cover the centre star. Later words must connect to tiles already on the board.","Place tiles in one straight horizontal or vertical line. Every word formed must be valid.","DL doubles a new letter, TL triples a new letter, DW doubles the word, and TW triples the word. Premium squares only count the first time a tile is placed there.","Use all seven tiles in one turn for a 50-point bingo bonus."],win:"Highest score wins when the tile bag is empty and a player uses their final tile, or after two full rounds of consecutive passes."},
 trivia_battle:{title:"Trivia Battle",intro:"All players answer the same question. Correct answers score points, with a speed bonus for the fastest answers.",steps:["Create or join an online room with 2–15 players.","The host starts a 10-question match.","Choose one of four answers before the timer ends.","Correct answers earn points; the fastest correct answer gets a small bonus.","The live scoreboard updates after each question."],win:"The highest score after 10 questions wins. Online only."},
 spyfall:{title:"Spyfall",intro:"Everyone gets the same secret location except one Spy. Ask questions, listen carefully and work out who is bluffing.",steps:["Create or join an online room with 3–15 players.","Everyone privately sees the location; the Spy only sees that they are the Spy.","Ask each other questions without saying the location outright.","The Spy may try to guess the location. The group can open a vote to identify the Spy.","Votes reveal the Spy and the result."],win:"The group wins by identifying the Spy. The Spy wins by correctly guessing the secret location. Online only."},

 burning_bridges:{title:"Burning Bridges",intro:"A private question, a secret choice and a coin toss. Play in turns and see who gets picked.",steps:["The current questioner writes a question for the next player in the turn order, such as “Who is most likely to…?”","Pass the phone to the named player. Only that player should read the question and choose the person it is about.","A coin is flipped. Heads reveals the selected person; tails keeps the answer secret.","Pass the phone back and tap Next turn. The next pair gets a new question. The game tracks how many times each person is picked."],win:"There are no points in this game. It is about the questions, surprises and the pick-count recap."},
 guess_the_facts:{title:"Guess the Facts",intro:"Find out which friend wrote each anonymous fact.",steps:["Add 3–10 players to the room.","Each player writes exactly five facts about themselves. Keep them fun and avoid private information.","All facts are shuffled and shown one at a time in random order.","On each turn, choose the player you think wrote the fact. The answer is revealed after the guess."],win:"The game ends when all facts have been guessed."},
 collect_fruits:{title:"Collect Fruits",intro:"Pass fruit chits around the group and try to collect a complete set of the same fruit.",steps:["Each player starts with a hidden hand of fruit chits. The number of matching fruits needed for a set equals the number of players.","On your turn, tap a chit once to reveal it, then tap it again to select it.","Tap Pass chit to send that fruit face-down to the next active player.","You can keep passing chits on your turns, or choose Stop my attempt to reveal your collection.","If your hand contains a full set of the same fruit, you win. Otherwise your turn is over and play moves on."],win:"The first player to collect a matching set of fruits equal to the number of players wins."},
 imposter:{title:"Who Is the Imposter?",intro:"Most players receive the same secret word. The Imposter gets a similar but different word and must blend in.",steps:["Add 4–14 players. Each player privately taps their card to reveal their word, then hides it and passes the phone.","Remember your word. Do not show your card or say the word out loud.","Take turns describing your word without saying it directly. The Imposter must sound convincing without knowing the group’s exact word.","After everyone describes, discuss who seems suspicious. The group can vote now or play another description round.","Everyone privately votes for the person they think is the Imposter. If the vote ties, vote again."],win:"If the Imposter is voted out, everyone else wins. If the group votes out someone innocent, the Imposter wins."},
 draw_guess:{title:"Draw & Guess",intro:"One player draws a secret word while everyone else races to guess it.",steps:["Create or join an online room with 2–15 players.","The drawer privately chooses one of three random words.","The drawer sketches on the shared canvas while everyone else guesses.","Everyone takes a turn drawing while the others guess.","Each player gets one drawing turn, then the game ends."],win:"The group wins when everyone has had a drawing turn."},
 mafia:{title:"Mafia",intro:"A hidden-role game: Killers secretly work together while the Doctor, Detective and Civilians try to identify them.",steps:["Add 5–20 players and choose the number of Killers. Roles are dealt privately: Killers, one Doctor, one Detective and Civilians.","Pass the phone around so each player can privately reveal their role, hide it and pass the phone on.","Killers secretly choose one target. The Doctor chooses one person to save, and the Detective privately guesses who is a Killer.","The result is revealed, then everyone discusses for up to three minutes without revealing their role.","Every active player privately votes for someone to eliminate. Tied votes eliminate nobody. Repeat rounds until one side wins."],win:"Civilians win when all Killers are eliminated. Killers win when the number of remaining Killers equals or exceeds the remaining non-Killers."}
};
function showGameGuide(id){
 const g=gameGuides[id];if(!g)return;
 document.getElementById("fdGameGuide")?.remove();
 const overlay=document.createElement("div");overlay.id="fdGameGuide";overlay.className="fd-guide-overlay";
 overlay.innerHTML='<section class="fd-guide-dialog" role="dialog" aria-modal="true" aria-labelledby="fdGuideTitle"><button type="button" class="guide-close-x" aria-label="Close guide">×</button><div class="guide-kicker">FRIEND DECK · HOW TO PLAY</div><h2 id="fdGuideTitle">'+esc(g.title)+'</h2><p class="guide-intro">'+esc(g.intro)+'</p><ol>'+g.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p class="guide-win"><b>How to win:</b> '+esc(g.win)+'</p><button type="button" class="guide-done">Got it</button></section>';
 document.body.append(overlay);
 const close=()=>overlay.remove();overlay.querySelector(".guide-close-x").onclick=close;overlay.querySelector(".guide-done").onclick=close;overlay.addEventListener("click",e=>{if(e.target===overlay)close()});
}
function offlineTurnPlayer(){if(online||!state)return null;const s=state;switch(s.phase){case 'burn_question':return s.asker?.name||null;case 'burn_pick':return s.target?.name||null;case 'fruit':return s.players[s.turn]?.name||null;case 'imposter_cards':case 'imposter_vote':return s.players[s.turn]?.name||null;case 'imposter_describe':return s.players.find(p=>p.id===s.describeOrder?.[s.turn])?.name||null;case 'mafia_cards':return s.players[s.turn]?.name||null;case 'mafia_kill':return s.players.filter(p=>p.active&&p.role==='Killer')[s.turn]?.name||null;case 'mafia_doctor':return s.players.find(p=>p.active&&p.role==='Doctor')?.name||null;case 'mafia_detective':return s.players.find(p=>p.active&&p.role==='Detective')?.name||null;case 'mafia_vote':return s.players.filter(p=>p.active)[s.turn]?.name||null;default:return null;}}

function recordOfflineEnd(){} 
function recordOnlineEnd(){} 
 
function shell(title,html){play.classList.remove('game-burning_bridges','game-collect_fruits','game-imposter','game-mafia','game-guess_the_facts');if(state?.id)play.classList.add('game-'+state.id);const manage=(online||state?.phase==='setup')?'':'<button class="btn btn-light" id="manageOffline">Players · kick / vote out</button>';const turnName=offlineTurnPlayer();const turnBanner=turnName?'<div class="offline-turn-banner"><span>NOW IT&#39;S</span><strong>'+esc(turnName)+'&#39;S TURN</strong></div>':'';play.innerHTML='<button class="back-link" id="arcBack">← All games</button><div class="arcHead game-'+(state?.id||'default')+' '+(turnName?'turn-active':'')+'"><div class="eyebrow">'+(online?'ONLINE · LIVE ROOM':'OFFLINE · PASS THE PHONE')+'</div><h1>'+title+'</h1></div>'+turnBanner+manage+html;document.getElementById('arcBack').onclick=async()=>{if(online){try{await api('leave_room')}catch{}if(pollHandle)clearInterval(pollHandle);pollHandle=null;online=null;clearOnlineSession();}show('arcadeHub')};document.getElementById('manageOffline')?.addEventListener('click',openOfflineManage)}
function startSetup(id){const g=games.find(x=>x[0]===id);state={id:id,title:g[2],min:g[3],max:g[4],players:[],history:{},turn:0,round:1};show('arcadePlay');setup()}
function setup(){let s=state;s.phase='setup';const playerRows=s.players.map((p,i)=>s.id==='guess_the_facts'?'<div>'+ (i+1)+'. '+esc(p.name)+' <button data-remove="'+p.id+'">Remove</button></div>':'<div class="setup-player-row"><span class="setup-player-number">'+String(i+1).padStart(2,'0')+'</span><span class="setup-player-name">'+esc(p.name)+'</span><button type="button" class="player-remove-btn" data-remove="'+p.id+'" aria-label="Remove '+esc(p.name)+'">× Remove</button></div>').join('');shell(s.title,'<div class="box"><h2>Players ('+s.players.length+'/'+s.max+')</h2><p class="muted">Add '+s.min+'–'+s.max+' players. Everyone shares this phone.</p><input id="playerName" maxlength="22" placeholder="Player name"><button class="btn btn-dark" id="addPlayer">Add +</button><div class="players '+(s.id==='guess_the_facts'?'':'setup-player-list')+'">'+playerRows+'</div>'+(s.id==='mafia'?'<p class="muted">Number of Killers</p><select id="killerCount">'+Array.from({length:maxKillers(s.players.length)},(_,i)=>'<option value="'+(i+1)+'" '+((i+1)===(s.players.length>=7?3:s.players.length===5?1:2)?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select>':'')+'<button class="btn btn-dark" id="startGame" '+(s.players.length<s.min?'disabled':'')+'>Start game →</button></div>');document.getElementById('addPlayer').onclick=()=>{let n=document.getElementById('playerName').value.trim();if(!n)return;if(s.players.length>=s.max)return alert('Maximum players reached.');if(s.players.some(p=>p.name.toLowerCase()===n.toLowerCase()))return alert('Name already added.');s.players.push({id:crypto.randomUUID(),name:n,active:true});setup()};document.getElementById('playerName').onkeydown=e=>{if(e.key==='Enter')document.getElementById('addPlayer').click()};play.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{s.players=s.players.filter(p=>p.id!==b.dataset.remove);setup()});document.getElementById('startGame').onclick=begin}
function options(exclude){return '<div class="choice">'+state.players.filter(p=>p.active&&p.id!==exclude).map(p=>'<button data-choice="'+p.id+'">'+esc(p.name)+'</button>').join('')+'</div>'}
function choose(fn){play.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>fn(b.dataset.choice))}
const tdTruths=[
"What's a small thing that always makes your day better?",
"Which song could you listen to on repeat?",
"What is one skill you'd love to learn?",
"What's the funniest harmless misunderstanding you've had?",
"Which fictional world would you visit for one day?",
"What is a food combination you secretly enjoy?",
"What's one goal you're excited about?",
"Which friend here would survive longest in a quiz show?",
"What is a moment from this year you want to remember?",
"What's a hobby people might not expect you to enjoy?"
];
const tdDares=[
"Do your best impression of a cartoon character for 15 seconds.",
"Speak like a news reporter until your next turn.",
"Make up a 10-second theme song for the group.",
"Try to name five football teams in 10 seconds.",
"Do a dramatic movie-trailer voice-over for the room.",
"Draw a cat in 20 seconds and show everyone.",
"Say the alphabet backwards as far as you can.",
"Give everyone in the room a fun, kind nickname.",
"Act out a sport without speaking and let others guess.",
"Sing or hum a tune for 10 seconds (your choice)."
];
function fdShuffleRoundRobin(items,previousId){const out=[...items].sort(()=>Math.random()-.5);if(out.length>1&&previousId&&out[0]?.id===previousId){const j=out.findIndex(x=>x.id!==previousId);if(j>0)[out[0],out[j]]=[out[j],out[0]];}return out;}
function truthDareStart(){const s=state;s.tdOrder=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.tdUsed=[];s.tdRound=0;s.tdCurrent=null;s.tdChoice=null;s.tdPrompt=null;truthDareSpin()}
function truthDareSpin(){const s=state,eligible=s.players.filter(p=>!s.tdUsed.includes(p.id));if(!eligible.length)s.tdUsed=[];let pool=s.players.filter(p=>!s.tdUsed.includes(p.id));const previous=s.tdLastId;if(pool.length>1&&pool[0]?.id===previous){const j=pool.findIndex(p=>p.id!==previous);if(j>0)[pool[0],pool[j]]=[pool[j],pool[0]];}const p=pool[Math.floor(Math.random()*pool.length)];s.tdCurrent=p;s.tdUsed.push(p.id);s.tdLastId=p.id;s.tdChoice=null;s.tdPrompt=null;truthDareRender(true)}
function truthDareRender(spinning){const s=state,p=s.tdCurrent;if(!p)return;const n=s.players.length,idx=s.players.findIndex(x=>x.id===p.id),step=360/n,target=360*5+(360-idx*step-step/2);const names=s.players.map((x,i)=>'<span class="td-name" style="--td-angle:'+(i*step)+'deg">'+esc(x.name)+'</span>').join('');
let body='<div class="box td-stage"><p class="muted">Round '+(s.tdRound+1)+' · '+n+' players</p><div class="td-wheel-wrap"><div class="td-pointer" aria-hidden="true">🍾</div><div class="td-wheel" id="tdWheel" style="--td-target:'+target+'deg">'+names+'</div></div><div class="td-picked" id="tdPicked">'+(spinning?'Bottle is spinning…':'Bottle landed on '+esc(p.name)+'!')+'</div>';
if(!spinning&&!s.tdChoice){body+='<h2 class="td-picked">'+esc(p.name)+', choose your card</h2><div class="choice"><button id="tdTruth" class="td-card">💭 TRUTH</button><button id="tdDare" class="td-card">⚡ DARE</button></div><p class="muted">You can always pass on a prompt. Keep it fun and respectful.</p>';}
else if(!spinning){body+='<div class="td-prompt"><small>'+s.tdChoice.toUpperCase()+' · '+esc(p.name)+'</small><h2>'+esc(s.tdPrompt)+'</h2><p class="muted">'+(s.tdChoice==='truth'?'Answer out loud.':'Complete the dare in front of everyone.')+'</p></div><button class="btn btn-dark" id="tdNext">Next spin →</button>';}
body+='</div>';shell('Truth or Dare',body);
if(spinning){const wheel=document.getElementById('tdWheel');requestAnimationFrame(()=>{if(wheel)wheel.classList.add('td-spinning')});setTimeout(()=>{if(state!==s||s.phase!=='truth_dare')return;const picked=document.getElementById('tdPicked');if(picked)picked.textContent='🍾 The bottle landed on '+p.name+'!';truthDareRender(false)},4300);return;}
const truth=document.getElementById('tdTruth'),dare=document.getElementById('tdDare');if(truth)truth.onclick=()=>truthDareChoose('truth');if(dare)dare.onclick=()=>truthDareChoose('dare');const next=document.getElementById('tdNext');if(next)next.onclick=()=>{s.tdRound++;truthDareSpin()};}
function truthDareChoose(type){const s=state;s.tdChoice=type;const list=type==='truth'?tdTruths:tdDares;s.tdPrompt=list[Math.floor(Math.random()*list.length)];truthDareRender(false)}
function begin(){let s=state;s.hostId=s.players[0].id;if(s.id==='truth_dare')return truthDareStart();if(s.id==='two_truths')return twoTruthsStart();if(s.id==='scrabble')return scrabbleStart();if(s.id==='burning_bridges'){s.order=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.turn=0;s.round=1;burnAsk()}if(s.id==='collect_fruits'){let n=s.players.length;s.fruitSetSize=n;let fruit=['🍎','🍌','🍇','🍊','🍓','🍉','🥝','🍍','🥭','🍒','🍐','🫐','🍋','🥥','🍑','🍈','🌽','🥕','🥑','🍅'].slice(0,n),deck=fruit.flatMap(f=>Array(n).fill(f)).sort(()=>Math.random()-.5);s.players.forEach((p,i)=>p.hand=[]);deck.forEach((fruit,i)=>s.players[i%n].hand.push(fruit));s.done=[];fruitTurn()}if(s.id==='imposter'){const pairs=[['Dolphin','Whale'],['Neymar Jr.','Mbappé'],['Pizza','Burger'],['Kuromi','Hello Kitty'],['Tiger','Lion'],['Minecraft','Roblox'],['Ferrari','Lamborghini'],['Penguin','Panda'],['Sushi','Ramen'],['Guitar','Piano'],['Football','Basketball'],['Moon','Sun'],['Mango','Peach'],['Spider-Man','Batman'],['Eiffel Tower','Big Ben'],['Taylor Swift','Billie Eilish'],['Coconut','Pineapple']];const pair=pairs[Math.floor(Math.random()*pairs.length)];s.word=pair[0];s.imposterWord=pair[1];s.imposter=s.players[Math.floor(Math.random()*s.players.length)].id;s.turn=0;s.votes={};impCard()}if(s.id==='mafia'){let k=Number(document.getElementById('killerCount').value),roles=['Killer','Doctor','Detective',...Array(k-1).fill('Killer'),...Array(s.players.length-k-2).fill('Civilian')].sort(()=>Math.random()-.5);s.players.forEach((p,i)=>p.role=roles[i]);s.round=1;s.killed=[];s.turn=0;mafiaCard()}}

const scrabbleValues={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10};
const scrabbleBag=()=>{const counts={A:9,B:2,C:2,D:4,E:12,F:2,G:3,H:2,I:9,J:1,K:1,L:4,M:2,N:6,O:8,P:2,Q:1,R:6,S:4,T:6,U:4,V:2,W:2,X:1,Y:2,Z:1,"?":2};return Object.entries(counts).flatMap(([l,n])=>Array(n).fill(l));};
const premium={TW:[[0,0],[0,7],[0,14],[7,0],[7,14],[14,0],[14,7],[14,14]],DW:[[1,1],[2,2],[3,3],[4,4],[7,7],[10,10],[11,11],[12,12],[13,13],[1,13],[2,12],[3,11],[4,10],[10,4],[11,3],[12,2],[13,1]],TL:[[1,5],[1,9],[5,1],[5,5],[5,9],[5,13],[9,1],[9,5],[9,9],[9,13],[13,5],[13,9]],DL:[[0,3],[0,11],[2,6],[2,8],[3,0],[3,7],[3,14],[6,2],[6,6],[6,8],[6,12],[7,3],[7,11],[8,2],[8,6],[8,8],[8,12],[11,0],[11,7],[11,14],[12,6],[12,8],[14,3],[14,11]]};
const premiumAt=(r,col)=>Object.entries(premium).find(([k,a])=>a.some(([y,x])=>y===r&&x===col))?.[0]||"";
const starterWords=new Set(("a an am as at be by do go he if in is it me my no of oh on or ox so to up us we ad ah ai al ar ba bi bo da de ed ef eh el em en er es et ex fa fe gi ha hi hm ho id jo ka ki la li lo ma mi mm mo mu na ne nu od oe oi om op os ow pa pe pi po qi re sh si ta ti uh um un ut ya ye yo za ace act add age ago aid aim air ale all and ant any ape apt arc are ark arm art ash ask ate awe axe bad bag ban bar bat bay bed bee beg bet bid big bin bit boa bob bog boo bow box boy bud bug bun bus buy cab can cap car cat cob cod cog cop cot cow coy cry cub cup cut dab dad dam day den dew did die dig dim dip dog dot dry due dug ear eat ebb eco egg ego elf elk elm end era eve ewe eye fad fan far fat fax fay fed fee few fib fig fin fir fit fix flu fly foe fog for fox fry fun fur gap gas gel gem get gig gin god got gum gun gut guy gym had ham has hat hay hem hen her hid him hip his hit hob hog hop hot how hub hue hug hum hut ice icy ill imp ink inn ion ire irk its ivy jam jar jaw jay jet jew jig job jog jot joy jug jut keg ken key kid kin kit lab lad lag lap law lay lea led leg let lid lie lip lit lob log lot low lug mad man map mat max may men met mid mix mob mod mop mow mud mug mum nab nag nap nay net new nib nil nip nit nod nor not now nun nut oak oar oat odd ode off oft ohm oil old one opt orb ore our out owe owl own pad pal pan pap par pat paw pay pea peg pen per pet pew pie pig pin pit ply pod pop pot pro pry pub pug pun pup pus put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod roe rot row rub rue rug rum run rye sad sag sap sat saw say sea see set sew she shy sin sip sir sis sit six ski sky sly sob sod son sop sow soy spa spy sub sue sum sun tab tad tag tan tap tar tax tea ten the thy tic tie tin tip toe ton too top toy try tub tug two use van vat vet vex via vie vim vow wag war was wax way web wed wee wet who why wig win wit woe won wow yak yam yap yaw yea yen yes yet yin you zap zen zip").split(/\s+/));
let scrabbleLexicon=new Set(starterWords);
let scrabbleLexiconSource="built-in starter list";
async function scrabbleLoadLexicon(){
 try{
  const response=await fetch("./scrabble-dictionary.txt",{cache:"no-store"});
  if(!response.ok)return;
  const raw=await response.text(),words=raw.toUpperCase().split(/[\s,;]+/).filter(w=>/^[A-Z]{2,15}$/.test(w));
  if(words.length>=14000){words.forEach(word=>scrabbleLexicon.add(word));scrabbleLexiconSource="CSW24 new-word supplement + expanded English word list";}
 }catch(e){console.info("Optional Scrabble word list unavailable; using starter list.");}
}
const scrabbleWordOK=w=>{const word=String(w||"").trim().toUpperCase();return word==="LIE"||scrabbleLexicon.has(word);};
function scrabbleDraw(p,n){for(let i=0;i<n&&state.bag.length;i++)p.rack.push(state.bag.pop());}
function scrabbleStart(){
 const s=state;s.phase="scrabble_play";s.board=Array.from({length:15},()=>Array(15).fill(null));s.bag=scrabbleBag().sort(()=>Math.random()-.5);
 s.players.forEach(p=>{p.rack=[];p.score=0;});s.players.forEach(p=>scrabbleDraw(p,7));
 s.turn=0;s.passCount=0;s.move=[];s.selected=null;s.scrabbleEnded=false;
 scrabbleLoadLexicon().then(()=>{if(state===s&&s.phase==="scrabble_play")scrabbleRender(false);});
 scrabbleRender(true);
}
function scrabbleTileAt(r,col){return state.move.find(t=>t.r===r&&t.c===col)||state.board[r][col];}
function scrabbleLine(r,col,dr,dc){
 let y=r,x=col;while(y-dr>=0&&y-dr<15&&x-dc>=0&&x-dc<15&&state.board[y-dr][x-dc]){y-=dr;x-=dc;}
 const coords=[],letters=[];while(y>=0&&y<15&&x>=0&&x<15){const t=scrabbleTileAt(y,x);if(!t)break;coords.push([y,x]);letters.push(t.letter);y+=dr;x+=dc;}
 return {coords,word:letters.join("")};
}
function scrabbleScore(word,tiles,coords){
 let sum=0,mult=1;
 for(let i=0;i<word.length;i++){
  const [r,col]=coords[i],tile=tiles.find(t=>t.r===r&&t.c===col),letter=word[i];
  let value=tile?.blank?0:(scrabbleValues[letter]||0);
  if(tile){const p=premiumAt(r,col);if(p==="DL")value*=2;if(p==="TL")value*=3;if(p==="DW")mult*=2;if(p==="TW")mult*=3;}
  sum+=value;
 }
 return sum*mult;
}
function scrabbleRender(showRules=false){
 const s=state,p=s.players[s.turn];if(!p)return;
 const squares=s.board.map((row,r)=>row.map((cell,col)=>{
  const pending=s.move.find(t=>t.r===r&&t.c===col),placed=cell||pending,prem=premiumAt(r,col);
  const center=r===7&&col===7;
  const label=placed?esc(placed.letter)+(placed.blank?"·":""):center?"":prem;
  const cls=placed?"occupied":center?"center-star":prem.toLowerCase();
  return '<button type="button" class="sc-square '+cls+'" data-cell="'+r+','+col+'" '+(placed?'disabled':'')+' aria-label="Row '+(r+1)+' column '+(col+1)+'">'+label+'</button>';
 }).join("")).join("");
 const rack=p.rack.map((l,i)=>'<button class="sc-tile '+(s.selected===i?'selected':'')+'" data-rack="'+i+'" '+(s.move.some(t=>t.rackIndex===i)?'disabled':'')+'>'+(l==="?"?"★":l)+'<small>'+(scrabbleValues[l]||0)+'</small></button>').join("");
 const pending=s.move.map(t=>t.letter+" → "+(t.r+1)+","+(t.c+1)).join(" · ");
 shell("🟩 Scrabble · "+esc(p.name),'<div class="box sc-game"><div class="sc-scorebar">'+s.players.map(x=>'<span><b>'+esc(x.name)+'</b> '+x.score+'</span>').join("")+'</div><p class="muted">Turn '+(s.turn+1)+' / '+s.players.length+' · Tile bag: '+s.bag.length+' · '+esc(scrabbleLexiconSource)+'</p><div class="sc-board">'+squares+'</div><p><b>Your rack</b></p><div class="sc-rack">'+rack+'</div><label class="muted">Direction for this turn <select id="scDirection"><option value="h">Horizontal →</option><option value="v">Vertical ↓</option></select></label><p class="muted">'+(s.selected==null?'Select a tile, then an empty board square.':"Selected tile: "+(p.rack[s.selected]==="?"?"Blank tile":"Letter "+p.rack[s.selected]))+'</p><p class="muted">Pending: '+esc(pending||"No tiles placed")+'</p><div class="sc-actions"><button class="btn btn-light" id="scUndo" '+(!s.move.length?'disabled':'')+'>Undo last tile</button><button class="btn btn-light" id="scExchange" '+(s.selected==null||s.bag.length<1?'disabled':'')+'>Exchange selected tile</button><button class="btn btn-light" id="scPass">Pass turn</button><button class="btn btn-dark" id="scSubmit" '+(!s.move.length?'disabled':'')+'>Play word →</button></div></div>');
 play.querySelectorAll("[data-rack]").forEach(b=>b.onclick=()=>{s.selected=Number(b.dataset.rack);scrabbleRender();});
 play.querySelectorAll("[data-cell]").forEach(b=>b.onclick=()=>{
  if(s.selected==null)return alert("Choose a tile first.");
  const [r,col]=b.dataset.cell.split(",").map(Number);if(scrabbleTileAt(r,col))return;
  let letter=p.rack[s.selected],blank=letter==="?";
  if(blank){letter=(prompt("Blank tile: choose a letter A–Z")||"").trim().toUpperCase();if(!/^[A-Z]$/.test(letter))return;}
  s.move.push({r,c:col,letter,rackIndex:s.selected,blank});s.selected=null;scrabbleRender();
 });
 document.getElementById("scUndo").onclick=()=>{const t=s.move.pop();if(t)s.selected=t.rackIndex;scrabbleRender();};
 document.getElementById("scExchange").onclick=()=>{
  if(s.selected==null||!s.bag.length)return;
  const old=p.rack.splice(s.selected,1)[0];const drawn=s.bag.pop();if(drawn)p.rack.push(drawn);s.bag.push(old);s.bag.sort(()=>Math.random()-.5);
  s.selected=null;s.move=[];s.passCount=0;s.turn=(s.turn+1)%s.players.length;scrabbleRender();
 };
 document.getElementById("scPass").onclick=()=>{
  s.move=[];s.selected=null;s.passCount++;if(s.passCount>=s.players.length*2)return scrabbleEnd();
  s.turn=(s.turn+1)%s.players.length;scrabbleRender();
 };
 document.getElementById("scSubmit").onclick=()=>scrabbleCommit();
 if(showRules)scrabbleRulesPopup();
}
function scrabbleRulesPopup(){
 const overlay=document.createElement("div");overlay.className="sc-rules-overlay";
 overlay.innerHTML='<section class="sc-rules"><h2>Scrabble · Quick rules</h2><p><b>🟥 TW — Triple Word:</b> total word score × 3.</p><p><b>🌸 DW — Double Word:</b> total word score × 2.</p><p><b>🟦 TL — Triple Letter:</b> that new letter × 3.</p><p><b>🩵 DL — Double Letter:</b> that new letter × 2.</p><p>Each player starts with 7 random tiles. First word covers the centre star. Build one straight line and connect to existing tiles. Every new word must be valid. Premium squares only count the first time a tile is placed. Use all 7 tiles for a +50 bonus.</p><p><b>Dictionary:</b> '+esc(scrabbleLexiconSource)+'. An official tournament list needs its licensed word file installed.</p><button class="btn btn-dark" id="scRulesOK">Got it — start playing</button></section>';
 document.body.append(overlay);document.getElementById("scRulesOK").onclick=()=>overlay.remove();
}
function scrabbleCommit(){
 const s=state,p=s.players[s.turn],move=s.move;if(!move.length)return;
 const rows=new Set(move.map(t=>t.r)),cols=new Set(move.map(t=>t.c));
 if(rows.size>1&&cols.size>1)return alert("All new tiles must be placed in one straight line.");
 let horizontal=rows.size===1;
 if(rows.size===1&&cols.size===1){
  const t=move[0],h=scrabbleLine(t.r,t.c,0,1),v=scrabbleLine(t.r,t.c,1,0);
  if(h.coords.length<2&&v.coords.length>1)horizontal=false;
  else if(v.coords.length<2&&h.coords.length>1)horizontal=true;
  else horizontal=document.getElementById("scDirection")?.value!=="v";
 }
 const dr=horizontal?0:1,dc=horizontal?1:0;
 const sorted=move.slice().sort((a,b)=>horizontal?a.c-b.c:a.r-b.r);
 let y=sorted[0].r,x=sorted[0].c;
 while(y-dr>=0&&x-dc>=0&&s.board[y-dr]?.[x-dc]){y-=dr;x-=dc;}
 const main=scrabbleLine(y,x,dr,dc);
 if(main.coords.length<2)return alert("Your move must create a word of at least two letters.");
 if(move.some(t=>!main.coords.some(([r,col])=>r===t.r&&col===t.c)))return alert("Your new tiles must all connect in one continuous line.");
 if(s.board.flat().every(cell=>!cell)){
  if(!move.some(t=>t.r===7&&t.c===7))return alert("Your first word must cover the centre star.");
 }else{
  const connected=main.coords.some(([r,col])=>s.board[r][col])||move.some(t=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dy,dx])=>s.board[t.r+dy]?.[t.c+dx]));
  if(!connected)return alert("Your word must connect to the existing board.");
 }
 const words=[{word:main.word,coords:main.coords}];
 const crossSeen=new Set();
 for(const t of move){
  const cross=scrabbleLine(t.r,t.c,horizontal?1:0,horizontal?0:1);
  if(cross.coords.length>1){
   const key=cross.coords.map(([r,col])=>r+","+col).join("|");
   if(!crossSeen.has(key)){crossSeen.add(key);words.push(cross);}
  }
 }
 for(const item of words)if(!scrabbleWordOK(item.word))return alert('"'+item.word+'" is not in the loaded word list. Check spelling or install the licensed Scrabble word list.');
 let score=words.reduce((sum,item)=>sum+scrabbleScore(item.word,move,item.coords),0);
 if(move.length===7)score+=50;
 move.forEach(t=>{s.board[t.r][t.c]={letter:t.letter,blank:t.blank};});
 move.map(t=>t.rackIndex).sort((a,b)=>b-a).forEach(i=>p.rack.splice(i,1));
 p.score+=score;s.passCount=0;scrabbleDraw(p,7-p.rack.length);s.move=[];s.selected=null;
 if(!s.bag.length&&!p.rack.length)return scrabbleEnd(p.id);
 s.turn=(s.turn+1)%s.players.length;scrabbleRender();
}
function scrabbleEnd(outPlayerId=null){
 const s=state;if(s.scrabbleEnded)return;s.scrabbleEnded=true;
 const remaining=p=>p.rack.reduce((sum,l)=>sum+(scrabbleValues[l]||0),0);
 if(outPlayerId){const finisher=s.players.find(p=>p.id===outPlayerId);let bonus=0;s.players.filter(p=>p.id!==outPlayerId).forEach(p=>{const value=remaining(p);p.score-=value;bonus+=value;});if(finisher)finisher.score+=bonus;}
 else s.players.forEach(p=>p.score-=remaining(p));
 const ranked=s.players.slice().sort((a,b)=>b.score-a.score),top=ranked[0]?.score??0,tied=ranked.filter(p=>p.score===top);
 shell("Scrabble · Match complete",'<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(tied[0]?.name||"Player")+' wins!')+'</div>'+ranked.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+p.score+' points</div>').join("")+'<button class="btn btn-dark" id="scAgain">Play again ↻</button><button class="btn btn-light" id="scHome">All games</button></div>');
 document.getElementById("scAgain").onclick=()=>{s.players.forEach(p=>{p.score=0;p.rack=[];});scrabbleStart();};
 document.getElementById("scHome").onclick=()=>show("arcadeHub");
}
function twoTruthsStart(){const s=state;s.turn=0;s.truthSets={};s.truthOrder=[];s.truthTurn=0;s.players.forEach(p=>p.score=0);twoTruthsWrite();}
function twoTruthsWrite(){
 const s=state;
 if(s.turn>=s.players.length){s.truthOrder=fdShuffleRoundRobin(s.players,s.truthLastId).map(p=>p.id);s.truthTurn=0;twoTruthsRound();return;}
 const p=s.players[s.turn];s.phase="truth_write";
 const lieSlot=Math.floor(Math.random()*3);
 const fields=[0,1,2].map(i=>'<div class="truth-write-row '+(i===lieSlot?'truth-write-lie':'truth-write-true')+'"><label>'+(i===lieSlot?'WRITE THE LIE HERE':'WRITE A TRUE STATEMENT')+'</label><input class="truth-input" maxlength="120" placeholder="'+(i===lieSlot?'Your made-up statement…':'Something true about you…')+'"></div>').join("");
 shell("Two Truths & One Lie",'<div class="box"><div class="truth-turn-name">'+esc(p.name)+'</div><p class="muted">It’s '+esc(p.name)+'’s turn. Write one lie in the red box and two true statements in the green boxes. Your name will be shown with the shuffled statements.</p>'+fields+'<button class="btn btn-dark" id="truthSubmit">Save & pass phone →</button></div>');
 document.getElementById("truthSubmit").onclick=()=>{
  const inputs=[...play.querySelectorAll(".truth-input")],statements=inputs.map(x=>x.value.trim());
  if(statements.some(x=>!x))return alert("Fill all three statements.");
  const order=[0,1,2].sort(()=>Math.random()-.5);
  s.truthSets[p.id]={statements:order.map(i=>statements[i]),lie:order.indexOf(lieSlot)};
  s.turn++;twoTruthsWrite();
 };
}
function twoTruthsRound(){
 const s=state;
 if(s.truthTurn>=s.truthOrder.length)return twoTruthsEnd();
 const authorId=s.truthOrder[s.truthTurn],author=s.players.find(p=>p.id===authorId),set=s.truthSets[authorId];s.truthLastId=authorId;
 if(!author||!set){s.truthTurn++;return twoTruthsRound();}
 s.voterOrder=s.players.filter(p=>p.id!==authorId).map(p=>p.id);
 s.voterIndex=0;s.votes={};twoTruthsVote(author,set);
}
function twoTruthsVote(author,set){
 const s=state;
 if(s.voterIndex>=s.voterOrder.length){
  s.players.forEach(p=>{if(s.votes[p.id]===set.lie)p.score=(p.score||0)+1;});
  const correct=s.players.filter(p=>p.id!==author.id&&s.votes[p.id]===set.lie).length;
  let revealOrder=[0,1,2].sort(()=>Math.random()-.5);while(revealOrder.every((v,i)=>v===i))revealOrder=[0,1,2].sort(()=>Math.random()-.5);
  const oldToNew=[0,0,0];revealOrder.forEach((oldIndex,newIndex)=>oldToNew[oldIndex]=newIndex);
  const revealSet={statements:revealOrder.map(i=>set.statements[i]),lie:oldToNew[set.lie]};
  const revealVotes={};Object.entries(s.votes).forEach(([id,index])=>revealVotes[id]=oldToNew[index]);
  shell("The lie is revealed",'<div class="box"><div class="eyebrow">THE STATEMENTS BELONG TO</div><div class="truth-turn-name">'+esc(author.name)+'</div>'+revealSet.statements.map((v,i)=>'<div class="result truth-reveal '+(i===revealSet.lie?'truth-is-lie':'truth-is-true')+'"><b>'+(i===revealSet.lie?'LIE':'TRUTH')+'</b><span>'+esc(v)+'</span></div>').join("")+'<p class="muted">'+correct+' of '+s.voterOrder.length+' players spotted the lie.</p>'+s.players.filter(p=>p.id!==author.id).map(p=>'<div class="result">'+esc(p.name)+': '+(revealVotes[p.id]===revealSet.lie?'Correct guess':'Incorrect guess')+'</div>').join("")+'<button class="btn btn-dark" id="truthNext">Next shuffled set →</button></div>');
  document.getElementById("truthNext").onclick=()=>{s.truthTurn++;twoTruthsRound();};return;
 }
 const voter=s.players.find(p=>p.id===s.voterOrder[s.voterIndex]);
 shell("Spot the lie",'<div class="box"><p class="truth-author-label">STATEMENTS BY '+esc(author.name)+'</p><div class="truth-turn-name">'+esc(voter.name)+'</div><p class="muted">It’s your turn. Choose the statement you think is the lie.</p>'+set.statements.map((v,i)=>'<button class="truth-option" data-truth="'+i+'"><span>'+esc(v)+'</span></button>').join("")+'</div>');
 play.querySelectorAll("[data-truth]").forEach(b=>b.onclick=()=>{if(s.votes[voter.id]!==undefined)return;s.votes[voter.id]=Number(b.dataset.truth);s.voterIndex++;twoTruthsVote(author,set);});
}
function twoTruthsEnd(){
 const s=state;s.phase="truth_done";const ranked=s.players.slice().sort((a,b)=>(b.score||0)-(a.score||0)),best=ranked[0]?.score||0,tied=ranked.filter(p=>(p.score||0)===best);
 shell("Two Truths & One Lie · Results",'<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(tied[0]?.name||"Player")+' wins!')+'</div>'+ranked.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+(p.score||0)+' correct guesses</div>').join("")+'<button class="btn btn-dark" id="truthAgain">Play again ↻</button><button class="btn btn-light" id="truthHome">All games</button></div>');
 document.getElementById("truthAgain").onclick=()=>{s.players.forEach(p=>p.score=0);twoTruthsStart();};
 document.getElementById("truthHome").onclick=()=>show("arcadeHub");
}
function burnAsk(){let s=state;s.phase='burn_question';if(s.turn>=s.order.length){s.order=fdShuffleRoundRobin(s.players,s.asker?.id).map(p=>p.id);s.turn=0;s.round=(s.round||1)+1;}let a=s.players.find(p=>p.id===s.order[s.turn]),t=s.players.find(p=>p.id===s.order[(s.turn+1)%s.order.length]);s.asker=a;s.target=t;shell('🔥 Burning Bridges','<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(a.name)+'</strong></div><div class="burn-player-card target"><small>PASS PHONE TO</small><strong>'+esc(t.name)+'</strong></div></div><p class="muted">First, '+esc(a.name)+' writes a private question for '+esc(t.name)+'.</p><textarea id="question" rows="3" placeholder="Who in this group always…?"></textarea><button class="btn btn-dark" id="sendQuestion">Send question privately →</button></div>');document.getElementById('sendQuestion').onclick=()=>{let q=document.getElementById('question').value.trim();if(!q)return alert('Write a question first.');s.question=q;burnTarget(a,t)}}
function burnTarget(a,t){state.phase='burn_pick';shell('🔥 Your turn to choose','<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(a.name)+'</strong></div><div class="burn-player-card target"><small>YOUR TURN · PHONE WITH</small><strong>'+esc(t.name)+'</strong></div></div><div class="secret" style="font-size:19px">'+esc(state.question)+'</div><p class="muted">Only '+esc(t.name)+' should choose who this question is about.</p>'+options()+'<p class="muted">Heads and Tails both have an equal 50% chance.</p></div>');choose(id=>{state.chosen=id;state.history[id]=(state.history[id]||0)+1;state.heads=Math.random()<.5;burnReveal()})}
function burnReveal(){let s=state;s.phase='burn_reveal';let p=s.players.find(x=>x.id===s.chosen),n=s.history[s.chosen],names='<div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(s.asker?.name||'Player')+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(s.target?.name||'Player')+'</strong></div></div>';shell('🪙 Coin toss', '<div class="box">'+names+coinMarkup(s.heads,true)+'<p class="muted">Only the questioner and target should see this. Pass the phone back.</p></div>');setTimeout(()=>{if(state!==s||s.phase!=='burn_reveal')return;shell(s.heads?'🪙 HEADS!':'🪙 TAILS!', '<div class="box">'+names+coinMarkup(s.heads,false)+'<div class="result">'+(s.heads?esc(p.name)+' was selected.':'The answer stays secret 🤫')+'</div>'+(n>=2?'<div class="result fire-pop">🔥 '+esc(p.name)+' has been picked '+n+' times!</div>':'')+'<p class="muted">Only the questioner and target should see this. Pass the phone back.</p><button class="btn btn-dark" id="next">Next turn →</button></div>');document.getElementById('next').onclick=()=>{s.turn++;burnAsk()}},1250)}
function burnEnd(){let s=state;s.phase='burn_done';recordOfflineEnd('burn_done');shell('Burning Bridges complete','<div class="box">'+Object.entries(s.history).sort((a,b)=>b[1]-a[1]).map(([id,n])=>'<div class="result">'+esc(s.players.find(p=>p.id===id).name)+' · '+n+' picks</div>').join('')+'<button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}
function fruitTurn(){let s=state;s.phase='fruit';if(s.done.length===s.players.length){recordOfflineEnd('fruit_done');shell('Collect Fruits finished','<div class="box"><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;return}let p=s.players[s.turn];if(s.done.includes(p.id)){s.turn=(s.turn+1)%s.players.length;return fruitTurn()}const fruitNames={'🍎':'Apple','🍌':'Banana','🍇':'Grapes','🍊':'Orange','🍓':'Strawberry','🍉':'Watermelon','🥝':'Kiwi','🍍':'Pineapple','🥭':'Mango','🍒':'Cherries','🍐':'Pear','🫐':'Blueberries','🍋':'Lemon','🥥':'Coconut','🍑':'Peach','🍈':'Melon','🌽':'Corn','🥕':'Carrot','🥑':'Avocado','🍅':'Tomato'};shell('🍉 '+esc(p.name)+'’s turn','<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap a chit to reveal its fruit. Tap the revealed chit again to select it for passing.</p><div class="choice fruit-chit-grid">'+p.hand.map((f,i)=>'<button type="button" class="fruit-chit" data-chit="'+i+'"><span class="fruit-chit-cover">🎴<small>Tap to reveal</small></span><span class="fruit-chit-face" hidden><strong>'+f+'</strong><small>'+fruitNames[f]+'</small></span></button>').join('')+'</div><p id="picked" class="muted">Tap any chit to reveal the fruit inside.</p><button class="btn btn-light" id="stop">Stop my attempt</button><button class="btn btn-dark" id="pass" disabled>Pass chit →</button></div>');let ix=null;play.querySelectorAll('[data-chit]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.chit);if(!b.dataset.revealed){b.dataset.revealed='1';b.querySelector('.fruit-chit-cover').hidden=true;b.querySelector('.fruit-chit-face').hidden=false;document.getElementById('picked').textContent='Revealed: '+p.hand[i]+' '+fruitNames[p.hand[i]]+'. Tap it again to select this chit.';return}play.querySelectorAll('[data-chit]').forEach(x=>x.classList.remove('selected'));ix=i;b.classList.add('selected');document.getElementById('picked').textContent='Selected: '+p.hand[ix]+' '+fruitNames[p.hand[ix]];document.getElementById('pass').disabled=false});document.getElementById('pass').onclick=()=>{if(ix===null)return;let ni=(s.players.indexOf(p)+1)%s.players.length;while(s.done.includes(s.players[ni].id))ni=(ni+1)%s.players.length;let next=s.players[ni];next.hand.push(p.hand.splice(ix,1)[0]);s.turn=ni;fruitTurn()};document.getElementById('stop').onclick=()=>{s.done.push(p.id);let counts={};p.hand.forEach(f=>counts[f]=(counts[f]||0)+1);fruitReveal(p,Object.values(counts).some(n=>n>=(s.fruitSetSize||s.players.length)))}}
function fruitReveal(p,win){state.phase='fruit_reveal';if(win)recordOfflineEnd('fruit_done',[p.id]);shell(win?'🏆 Full set!':'Attempt stopped','<div class="box"><div class="result">'+(win?esc(p.name)+' wins!':'No full set for '+esc(p.name)+'.')+'</div><p class="muted">Their complete collection is now public.</p><div class="secret">'+p.hand.join(' ')+'</div><button class="btn btn-dark" id="next">'+(win?'Finish game':'Next player →')+'</button></div>');document.getElementById('next').onclick=()=>{if(win){shell('Collect Fruits winner','<div class="box"><div class="result">'+esc(p.name)+' wins 🍉</div><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}else{state.turn=(state.players.indexOf(p)+1)%state.players.length;fruitTurn()}}}
function impCard(){let s=state;s.phase='imposter_cards';if(s.turn>=s.players.length){s.turn=0;s.describeOrder=fdShuffleRoundRobin(s.players,s.describeLastId).map(p=>p.id);return impDescribe()}let p=s.players[s.turn];const secret=esc(p.id===s.imposter?s.imposterWord:s.word);shell('🔒 Private card '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap the card to reveal your secret privately.</p><button type="button" class="private-flip-card" id="flipPrivate"><span class="private-card-back">🎴<small>TAP TO REVEAL</small></span><span class="private-card-secret" hidden>'+secret+'</span></button><button class="btn btn-dark" id="ready" disabled>Hide card & pass phone</button></div>');const card=document.getElementById('flipPrivate'),ready=document.getElementById('ready');card.onclick=()=>{card.classList.add('is-revealed');card.querySelector('.private-card-back').hidden=true;card.querySelector('.private-card-secret').hidden=false;ready.disabled=false};ready.onclick=()=>{s.turn++;impCard()}}
function impDescribe(){let s=state;s.phase='imposter_describe';if(s.turn>=s.describeOrder.length){shell('Description round complete','<div class="box"><p>Vote now or have one more round?</p><button class="btn btn-dark" id="vote">Vote now</button><button class="btn btn-light" id="more">One more round</button></div>');document.getElementById('vote').onclick=()=>{s.turn=0;s.votes={};impVote()};document.getElementById('more').onclick=()=>{s.round++;s.turn=0;s.describeOrder=fdShuffleRoundRobin(s.players,s.describeLastId).map(p=>p.id);impDescribe()};return}let p=s.players.find(x=>x.id===s.describeOrder[s.turn]);s.describeLastId=p?.id;shell('Round '+s.round+' · '+esc(p.name),'<div class="box"><div class="burn-player-card target"><small>DEFINE THE WORD NOW</small><strong>'+esc(p.name)+'</strong></div><p class="muted">Pass phone to '+esc(p.name)+'. Describe your secret aloud without saying the word.</p><button class="btn btn-dark" id="done">Description done →</button></div>');document.getElementById('done').onclick=()=>{s.turn++;impDescribe()}}
function impVote(){let s=state;s.phase='imposter_vote';if(s.turn>=s.players.length){let max=Math.max(...Object.values(s.votes)),ids=Object.keys(s.votes).filter(id=>s.votes[id]===max);if(ids.length>1){shell('Vote tied','<div class="box"><p>No one is eliminated. Vote again.</p><button class="btn btn-dark" id="revote">Revote</button></div>');document.getElementById('revote').onclick=()=>{s.votes={};s.turn=0;impVote()};return}let out=ids[0],caught=out===s.imposter;s.phase='imposter_done';recordOfflineEnd('imposter_done',caught?s.players.filter(p=>p.id!==s.imposter).map(p=>p.id):[s.imposter]);shell('Imposter revealed','<div class="box"><div class="result">'+esc(s.players.find(p=>p.id===out).name)+' was eliminated.</div><div class="secret">'+(caught?'🎉 Other players win!':'🕵️ Imposter wins!')+'</div><p>Group word: '+esc(s.word)+'</p><p>Imposter word: '+esc(s.imposterWord)+'</p><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;return}let p=s.players[s.turn];shell('Vote '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Vote for who you think is the Imposter.</p>'+options(p.id)+'</div>');choose(id=>{s.votes[id]=(s.votes[id]||0)+1;s.turn++;impVote()})}
function mafiaCard(){let s=state;s.phase='mafia_cards';if(s.turn>=s.players.length){s.turn=0;return killerTurn()}let p=s.players[s.turn];const role=p.role==='Killer'?'🔴 KILLER':p.role==='Doctor'?'🩺 DOCTOR':p.role==='Detective'?'🕵️ DETECTIVE':'👤 CIVILIAN';shell('🔒 Role card '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap the card to reveal your role privately.</p><button type="button" class="private-flip-card" id="flipPrivate"><span class="private-card-back">🎴<small>TAP TO REVEAL</small></span><span class="private-card-secret" hidden>'+role+'</span></button><button class="btn btn-dark" id="ready" disabled>Hide role & pass phone</button></div>');const card=document.getElementById('flipPrivate'),ready=document.getElementById('ready');card.onclick=()=>{card.classList.add('is-revealed');card.querySelector('.private-card-back').hidden=true;card.querySelector('.private-card-secret').hidden=false;ready.disabled=false};ready.onclick=()=>{s.turn++;mafiaCard()}}
function killerTurn(){let s=state;s.phase='mafia_kill';let ks=s.players.filter(p=>p.active&&p.role==='Killer');if(!ks.length)return mafiaEnd('Civilians');s.kVotes={};s.turn=0;killerPick()}
function killerPick(){let s=state,ks=s.players.filter(p=>p.active&&p.role==='Killer');if(s.turn>=ks.length){const votes=Object.entries(s.kVotes),high=Math.max(0,...votes.map(x=>x[1])),top=votes.filter(x=>x[1]===high);s.target=top[Math.floor(Math.random()*top.length)]?.[0]||null;return doctorTurn()}let p=ks[s.turn];shell('🌙 Killer action '+(s.turn+1)+'/'+ks.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Killers select one target together.</p>'+options(p.id)+'</div>');choose(id=>{s.kVotes[id]=(s.kVotes[id]||0)+1;s.turn++;killerPick()})}
function doctorTurn(){let s=state;s.phase='mafia_doctor';let d=s.players.find(p=>p.active&&p.role==='Doctor');if(!d){s.saved=null;return detectiveTurn()}shell('🩺 Doctor’s turn','<div class="box"><p class="muted">Pass phone to '+esc(d.name)+'. Choose anyone to save, including yourself.</p>'+options()+'</div>');choose(id=>{s.saved=id;detectiveTurn()})}
function detectiveTurn(){let s=state;s.phase='mafia_detective';let d=s.players.find(p=>p.active&&p.role==='Detective');if(!d){s.guess=null;return mafiaReveal()}shell('🕵️ Detective’s turn','<div class="box"><p class="muted">Pass phone to '+esc(d.name)+'. Guess one person you suspect is a Killer.</p>'+options(d.id)+'</div>');choose(id=>{s.guess=id;mafiaReveal()})}
function mafiaReveal(){let s=state;s.phase='mafia_discussion';let v=s.players.find(p=>p.id===s.target),saved=s.target&&s.saved===s.target;if(v&&!saved){v.active=false;s.killed.push(v.id)}let correct=!!(s.guess&&s.players.find(p=>p.id===s.guess)?.role==='Killer');let lines=[v?(saved?'The targeted player was saved.':v.name+' was eliminated.'):'No target selected.','Doctor '+(saved?'saved the correct person':'saved the wrong person')+'.','Detective '+(correct?'guessed correctly':'guessed incorrectly')+'.'];let alive=s.players.filter(p=>p.active),killerCount=alive.filter(p=>p.role==='Killer').length,civilianCount=alive.length-killerCount;if(killerCount===0||killerCount>=civilianCount){mafiaEnd(killerCount===0?'Civilians':'Killers',lines);return}shell('Round '+s.round+' results','<div class="box">'+lines.map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<p class="muted">Roles remain secret. Discuss face-to-face for 180 seconds.</p><div class="secret" id="timer">03:00</div><button class="btn btn-dark" id="talk">End discussion & vote</button></div>');let t=180;clearInterval(s.timer);s.timer=setInterval(()=>{t--;if(document.getElementById('timer'))document.getElementById('timer').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');if(t<=0){clearInterval(s.timer);mafiaVote()}},1000);document.getElementById('talk').onclick=()=>{clearInterval(s.timer);mafiaVote()}}
function mafiaVote(){state.votes={};state.turn=0;mafiaVoter()}
function mafiaVoter(){let s=state;s.phase='mafia_vote';let alive=s.players.filter(p=>p.active);if(s.turn>=alive.length){let max=Math.max(0,...Object.values(s.votes)),ids=Object.keys(s.votes).filter(id=>s.votes[id]===max);if(ids.length>1){shell('Voting tie · tied players safe','<div class="box"><p>No one is eliminated.</p><button class="btn btn-dark" id="next">Next round</button></div>');document.getElementById('next').onclick=mafiaCheck;return}let p=s.players.find(x=>x.id===ids[0]);if(p)p.active=false;s.phase='mafia_vote_result';shell('Voting result','<div class="box"><div class="result">'+esc(p?.name||'Player')+' was voted out. Role stays secret.</div><button class="btn btn-dark" id="next">Continue →</button></div>');document.getElementById('next').onclick=mafiaCheck;return}let p=alive[s.turn];shell('Vote '+(s.turn+1)+'/'+alive.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Vote for one player. You cannot vote yourself.</p>'+options(p.id)+'</div>');choose(id=>{s.votes[id]=(s.votes[id]||0)+1;s.turn++;mafiaVoter()})}
function mafiaCheck(){let s=state,k=s.players.filter(p=>p.active&&p.role==='Killer').length,o=s.players.filter(p=>p.active).length-k;if(k===0)return mafiaEnd('Civilians');if(k>=o)return mafiaEnd('Killers');s.round++;killerTurn()}
function mafiaEnd(w,roundResults=[]){let s=state;s.phase='mafia_done';recordOfflineEnd('mafia_done',s.players.filter(p=>w==='Killers'?p.role==='Killer':p.role!=='Killer').map(p=>p.id));clearInterval(s.timer);shell('🏆 '+w+' win!','<div class="box">'+roundResults.map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<div class="secret">'+w+' have won the game.</div><h2>All roles revealed</h2>'+s.players.map(p=>'<div class="result">'+esc(p.name)+' · '+p.role+(p.active?'':' · eliminated')+'</div>').join('')+'<button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}


function openOfflineManage(){
 if(online||!state)return;
 const s=state,active=s.players;
 const overlay=document.createElement('div');overlay.id='offlineManageOverlay';overlay.style.cssText='position:fixed;inset:0;background:#17130fcc;z-index:9999;display:grid;place-items:center;padding:16px';
 const panel=document.createElement('div');panel.style.cssText='background:#fffaf1;border-radius:18px;padding:20px;width:min(100%,520px);max-height:85vh;overflow:auto;color:#28231d';
 overlay.append(panel);document.body.append(overlay);
 function close(){overlay.remove()}
 function render(){
  panel.innerHTML='<h2>Player controls</h2><p class="muted">Host: '+esc(s.players.find(p=>p.id===s.hostId)?.name||"No host")+'. Pass the phone to the host for an immediate kick. Anyone can start a majority vote.</p>'+s.players.map(p=>'<div class="arcade-player"><b>'+esc(p.name)+'</b> '+(p.id===s.hostId?'👑':'')+(p.id!==s.hostId?' <button data-kick-off="'+p.id+'">Kick</button>':'')+' <button data-vote-off="'+p.id+'">Vote out</button></div>').join('')+'<button class="btn btn-light" id="closeManage">Close</button>';
  panel.querySelector('#closeManage').onclick=close;
  panel.querySelectorAll('[data-kick-off]').forEach(b=>b.onclick=()=>{if(!confirm('Host: kick '+(s.players.find(p=>p.id===b.dataset.kickOff)?.name||'this player')+'?'))return;removeOfflinePlayer(b.dataset.kickOff);close();});
  panel.querySelectorAll('[data-vote-off]').forEach(b=>b.onclick=()=>offlineVote(b.dataset.voteOff));
 }
 function offlineVote(targetId){
  const target=s.players.find(p=>p.id===targetId);if(!target)return;
  const voters=s.players.filter(p=>p.id!==targetId);let yes=0,index=0;
  function ask(){
   if(index>=voters.length){const threshold=Math.floor(s.players.length/2)+1;if(yes>=threshold){removeOfflinePlayer(targetId);close();alert(target.name+' was removed by majority vote.')}else{close();alert('Majority not reached. '+target.name+' stays in the game.')}return}
   const voter=voters[index];panel.innerHTML='<h2>Vote to remove '+esc(target.name)+'?</h2><p class="muted">Pass the phone to '+esc(voter.name)+'. Their vote is private.</p><div class="arcade-actions"><button class="btn btn-dark" id="yesVote">Vote out</button><button class="btn btn-light" id="noVote">Keep player</button></div><button class="btn btn-light" id="cancelVote">Cancel vote</button>';
   panel.querySelector('#yesVote').onclick=()=>{yes++;index++;ask()};
   panel.querySelector('#noVote').onclick=()=>{index++;ask()};
   panel.querySelector('#cancelVote').onclick=render;
  }
  ask();
 }
 render();
}
function removeOfflinePlayer(id){
 const s=state,idx=s.players.findIndex(p=>p.id===id);if(idx<0)return;
 const removed=s.players[idx];
 if(s.id==='collect_fruits'&&removed.hand?.length&&s.players.length>1){const receiver=s.players[(idx+1)%s.players.length];if(receiver.id!==removed.id)receiver.hand=[...(receiver.hand||[]),...removed.hand];}
 s.players=s.players.filter(p=>p.id!==id);
 if(s.order){const oldOrder=[...s.order],oldTurn=s.turn;s.order=s.order.filter(x=>x!==id);if(oldOrder.indexOf(id)<oldTurn)s.turn=Math.max(0,s.turn-1);s.turn=Math.min(s.turn,Math.max(0,s.order.length-1));}else if(idx<s.turn){s.turn=Math.max(0,s.turn-1);}s.turn=Math.min(s.turn,Math.max(0,s.players.length-1));
 if(s.hostId===id&&s.players.length)s.hostId=s.players[Math.floor(Math.random()*s.players.length)].id;
 if(s.done)s.done=s.done.filter(x=>x!==id);
 if(s.voteBallots)delete s.voteBallots[id];if(s.votes){delete s.votes[id];for(const voter of Object.keys(s.votes))if(s.votes[voter]===id)delete s.votes[voter];}
 if(s.id==='imposter'&&s.imposter===id){s.imposterRemoved=true;}
 if(s.id==='mafia'&&s.phase!=='mafia_done'){const k=s.players.filter(p=>p.role==='Killer').length,others=s.players.length-k;if(k===0)return mafiaEnd('Civilians');if(k>=others)return mafiaEnd('Killers');}
 if(s.players.length===0){show('arcadeHub');return;}
 if(s.phase==='burn_question')burnAsk();
 else if(s.phase==='burn_pick'){if(s.asker?.id===id||s.target?.id===id){s.turn++;burnAsk()}else burnTarget(s.asker,s.target);}
 else if(s.phase==='fruit')fruitTurn();
 else if(s.phase==='imposter_cards')impCard();
 else if(s.phase==='imposter_describe')impDescribe();
 else if(s.phase==='imposter_vote')impVote();
 else if(s.phase==='mafia_cards')mafiaCard();
 else if(s.phase==='mafia_kill')killerTurn();
 else if(s.phase==='mafia_doctor')doctorTurn();
 else if(s.phase==='mafia_detective')detectiveTurn();
 else if(s.phase==='mafia_vote')mafiaVoter();
 else if(s.phase==='imposter_done'||s.phase==='mafia_done'){}
 if(s.imposterRemoved&&s.id==='imposter'){shell('Imposter removed','<div class="box"><div class="result">The Imposter left the game. The other players win.</div><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;}
}

/* Online multiplayer for the four new games. Secrets are issued by the Edge Function and only returned to each player's session. */
const API_URL="https://antqqabimhgepykkkmwl.supabase.co/functions/v1/multiplayer-game-api";
const API_KEY="sb_publishable_w6n4kCXq8cJoyd-8PE0HoQ_YBPYoI_7";
let online=null,pollHandle=null,renderingOnline=false,autoEndedRound=null,refreshInFlight=false,lastRenderedSnapshot="";
function saveOnlineSession(){try{if(online)sessionStorage.setItem('friendArcadeSession',JSON.stringify({roomId:online.roomId,token:online.token,playerId:online.playerId,isHost:online.isHost,code:online.code,gameType:online.gameType}));}catch{}}
function clearOnlineSession(){try{sessionStorage.removeItem('friendArcadeSession')}catch{}}
async function api(action,extra={}) {
 const body={action,...extra};
 if(online&&action!=="create_room"&&action!=="join_room"){body.roomId=online.roomId;body.token=online.token;}
 const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json","apikey":API_KEY},body:JSON.stringify(body)});
 const data=await res.json();if(!res.ok||data.error)throw new Error(data.error||"Online request failed.");return data;
}
['onlineCreate','offlineCreate'].forEach(id=>document.getElementById(id)?.addEventListener('click',()=>{hub.classList.remove('active');play.classList.remove('active')}));
const homeLink=document.querySelector('.topbar .brand');
homeLink?.addEventListener('click',async event=>{
 event.preventDefault();
 if(online){
  try{await api('leave_room')}catch{}
  if(pollHandle)clearInterval(pollHandle);
  pollHandle=null;online=null;clearOnlineSession();lastRenderedSnapshot='';
 }
 show('arcadeHub');
});
async function onlineEntry(id,kind,name,code=""){
 if(!name||!name.trim())return alert("Enter your player name first.");
 try{
  let data;
  if(kind==="create")data=await api("create_room",{name:name.trim(),gameType:id});
  else if(kind==="join"){if(!code.trim())return alert("Enter the 6-character room code.");data=await api("join_room",{name:name.trim(),code:code.trim().toUpperCase()});}
  else return;
  online={roomId:data.roomId,token:data.token,playerId:data.playerId,isHost:data.isHost,code:data.code,gameType:id,privateState:data.privateState||{},snapshot:null};lastRenderedSnapshot="";
  state={id,title:games.find(x=>x[0]===id)[2],min:games.find(x=>x[0]===id)[3],max:games.find(x=>x[0]===id)[4]};
  show('arcadePlay');saveOnlineSession();
  if(pollHandle)clearInterval(pollHandle);await refreshOnline();if(online)pollHandle=setInterval(refreshOnline,1300);
 }catch(e){alert(e.message);}
}
function launchLegacyGuess(mode,name,code){
 window.__friendDeckEntry={name:name||"",code:code||""};
 show("homeScreen");
 const id=mode==="create"?"onlineCreate":mode==="join"?"onlineJoin":"offlineCreate";
 const button=document.getElementById(id);
 if(!button){alert("That game option is not ready yet. Refresh the page and try again.");return;}
 button.click();
}
function openGameMode(id){
 const g=games.find(x=>x[0]===id);if(!g)return;
 state={id,title:g[2],min:g[3],max:g[4],players:[],history:{},turn:0,round:1};
 show("arcadePlay");
 play.innerHTML='<button type="button" class="back-link" id="modeBack">← All games</button><div class="arcHead"><div class="eyebrow">CHOOSE YOUR MODE</div><h1>'+(id==="guess_the_facts"?"Guess the Facts":esc(g[2]))+'</h1><p>Enter your name, then choose how to play.</p></div><div class="mode-wrap"><div class="mode-card"><h2>🎮 Let’s get the group together</h2><div class="mode-actions"><label for="modePlayerName">Your name</label><input id="modePlayerName" maxlength="22" placeholder="Enter your name…" autocomplete="name"><button type="button" class="btn btn-dark" id="modeCreate">＋ Create Room</button><div class="mode-divider">OR JOIN FRIENDS</div><div class="join-row"><input id="modeCode" maxlength="6" placeholder="6-character room code" autocapitalize="characters"><button type="button" class="btn btn-light" id="modeJoin">Join Room ↗</button></div><div class="mode-divider">OR</div><button type="button" class="btn mode-offline" id="modeOffline">📱 Play Offline</button></div></div></div>';
 document.getElementById("modeBack").onclick=()=>show("arcadeHub");
 const identity=()=>{const username=document.getElementById("modePlayerName")?.value.trim()||"";if(username.length<2||username.length>22){alert("Enter a name between 2 and 22 characters.");return null;}return {username};};
 if(['two_truths','scrabble'].includes(id)){
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  document.getElementById("modeOffline").onclick=()=>startSetup(id);
  return;
 }
 if(['trivia_battle','spyfall'].includes(id)){
  document.querySelector("#arcadePlay .mode-offline")?.remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  return;
 }
 if(id==='truth_dare'){
  document.querySelector("#arcadePlay .mode-create")?.remove();
  document.getElementById("modeCreate").remove();
  document.querySelector("#arcadePlay .mode-divider")?.remove();
  document.getElementById("modeJoin").remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  const note=document.createElement("p");note.className="muted";note.textContent="Online room play is being prepared; the offline game is ready now.";document.querySelector("#arcadePlay .mode-actions")?.insertBefore(note,document.getElementById("modeOffline"));
  document.getElementById("modeOffline").onclick=()=>startSetup(id);
  return;
 }
 if(id==='draw_guess'){
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  document.querySelector("#arcadePlay .mode-offline")?.remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  return;
 }
 document.getElementById("modeCreate").onclick=()=>{const p=identity();if(!p)return;if(id==="guess_the_facts")launchLegacyGuess("create",p.username,"");else onlineEntry(id,"create",p.username);};
 document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");if(id==="guess_the_facts")launchLegacyGuess("join",p.username,code);else onlineEntry(id,"join",p.username,code);};
 document.getElementById("modeOffline").onclick=()=>{if(id==="guess_the_facts"){const p=identity();if(p)launchLegacyGuess("offline",p.username,"");}else startSetup(id);};
}

function updateOnlineClock(snap){
 const pub=snap?.publicState||{};
 if(snap?.phase==="draw_playing"){
  const left=Math.max(0,90-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  const el=document.getElementById("drawTimer");if(el)el.textContent=left+"s";
 }else if(snap?.phase==="mafia_discussion"){
  const left=Math.max(0,Math.ceil(((pub.discussionEndsAt||Date.now())-Date.now())/1000));
  const el=document.querySelector("#arcadePlay h2");if(el&&el.textContent.startsWith("💬 Discussion"))el.textContent="💬 Discussion · "+String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
 }else if(snap?.phase==="trivia_question"){
  const left=Math.max(0,30-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  const el=document.getElementById("triviaTimer");if(el)el.textContent=left+"s";
  const key=String(snap.roomId||snap.code)+":"+pub.questionIndex+":"+pub.startedAt;
  if(left<=0&&snap.isHost&&triviaTimeoutKey!==key){triviaTimeoutKey=key;sendOnline("trivia_timeout");}
 }
}
async function refreshOnline(){
 if(!online||renderingOnline||refreshInFlight)return;
 refreshInFlight=true;
 try{
  const snap=await api("snapshot");
  const signature=JSON.stringify({phase:snap.phase,publicState:snap.publicState,privateState:snap.privateState,players:snap.players,chat:snap.chat,isHost:snap.isHost,hostPlayerId:snap.hostPlayerId,playerId:snap.playerId,code:snap.code});
  online.snapshot=snap;online.privateState=snap.privateState||{};online.isHost=snap.isHost;
  if(!window.__fdDrawing){
   if(signature!==lastRenderedSnapshot){lastRenderedSnapshot=signature;renderOnline();}
   else updateOnlineClock(snap);
  }
 }catch(e){
  if(String(e.message).includes("session")||String(e.message).includes("active")){
   clearInterval(pollHandle);pollHandle=null;online=null;lastRenderedSnapshot="";clearOnlineSession();alert("You are no longer in this room.");show("arcadeHub");
  }else console.warn("Friend Deck room refresh failed:",e);
 }finally{refreshInFlight=false;}
}
function onlineModeration(snap){
 const me=snap.playerId,host=snap.isHost;
 return '<div class="box"><h3>Room controls</h3><div class="room-code-share"><small>ROOM CODE · SHARE WITH FRIENDS</small><strong>'+esc(snap.code)+'</strong><button type="button" data-copy-room-code="'+esc(snap.code)+'">Copy room code</button></div><p class="muted">Host: '+esc(snap.players.find(p=>p.id===snap.hostPlayerId)?.display_name||snap.players.find(p=>p.id===snap.hostPlayerId)?.name||"Player")+'</p><div class="players">'+snap.players.map(p=>'<div>'+esc(p.display_name||p.name)+' '+(p.id===snap.hostPlayerId?'👑':'')+(host&&p.id!==me?' <button data-kick="'+p.id+'">Kick</button>':'')+(p.id!==me?' <button data-voteout="'+p.id+'">Vote out</button>':'')+'</div>').join('')+'</div><button class="btn btn-light" id="leaveOnline">Leave room</button></div>';
}
function bindModeration(){
 play.querySelectorAll('[data-copy-room-code]').forEach(b=>b.onclick=async()=>{const code=b.dataset.copyRoomCode;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(code)}else{const field=document.createElement('textarea');field.value=code;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('Copy unavailable')}b.textContent='Copied!';}catch{alert('Room code: '+code)}});
 play.querySelectorAll('[data-kick]').forEach(b=>b.onclick=async()=>{if(!confirm("Kick this player?"))return;try{await api("kick",{targetPlayerId:b.dataset.kick});await refreshOnline()}catch(e){alert(e.message)}});
 play.querySelectorAll('[data-voteout]').forEach(b=>b.onclick=async()=>{try{const r=await api("vote_out",{targetPlayerId:b.dataset.voteout});alert(r.removed?"Player removed by majority vote.":"Vote recorded. Majority is required.");await refreshOnline()}catch(e){alert(e.message)}});
 const leave=document.getElementById("leaveOnline");if(leave)leave.onclick=async()=>{try{await api("leave_room");}catch{}clearInterval(pollHandle);pollHandle=null;online=null;lastRenderedSnapshot="";clearOnlineSession();show("arcadeHub");};
}
async function sendOnline(type,payload={}){try{await api("submit_action",{type,payload});await refreshOnline()}catch(e){alert(e.message)}}
function onlineChoice(players,cb,exclude){return '<div class="choice">'+players.filter(p=>p.active!==false&&p.id!==exclude).map(p=>'<button data-online-choice="'+p.id+'">'+esc(p.name||p.display_name)+'</button>').join('')+'</div>'}
function bindOnlineChoices(cb){play.querySelectorAll('[data-online-choice]').forEach(b=>b.onclick=()=>cb(b.dataset.onlineChoice))}
function renderOnline(){
 if(!online||!online.snapshot)return;
 if(online.snapshot.phase==='lobby')autoEndedRound=null;
 renderingOnline=true;
 const s=online.snapshot,pub=s.publicState||{},priv=s.privateState||{},me=s.playerId,players=pub.players||s.players.map(p=>({id:p.id,name:p.display_name,active:true})),mine=players.find(p=>p.id===me);
 recordOnlineEnd(s,pub,priv,me);
 let body="",title=state.title;
 if(s.phase==="lobby"){
  body='<div class="box"><h2>Room lobby</h2><p class="muted">'+players.length+' / '+state.max+' players · '+state.min+' minimum. Share the code above with friends.</p><div class="players">'+players.map(p=>'<div>'+esc(p.name||p.display_name)+(p.id===s.hostPlayerId?' 👑 Host':'')+'</div>').join('')+'</div>'+(s.isHost?(state.id==="mafia"?'<label class="muted">Number of Killers</label><select id="onlineKillers">'+Array.from({length:maxKillers(players.length)},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join('')+'</select>':'')+'<button class="btn btn-dark" id="onlineStart" '+(players.length<state.min?'disabled':'')+'>Start game →</button>':'<p class="muted">Waiting for the host to start…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);const st=document.getElementById("onlineStart");if(st)st.onclick=async()=>{try{await api("start_game",{killerCount:Number(document.getElementById("onlineKillers")?.value||0)});await refreshOnline()}catch(e){alert(e.message)}};
 
 }else if(s.phase==="truth_write"){
  const readyIds=Array.isArray(pub.truthReadyIds)?pub.truthReadyIds:[],isReady=readyIds.includes(me);
  if(!isReady){
   if(!Number.isInteger(state.truthLieSlot))state.truthLieSlot=Math.floor(Math.random()*3);
   const lie=state.truthLieSlot,fields=[0,1,2].map(i=>'<div class="truth-write-row '+(i===lie?'truth-write-lie':'truth-write-true')+'"><label>'+(i===lie?'WRITE THE LIE HERE':'WRITE A TRUE STATEMENT')+'</label><input class="truth-input" maxlength="120" placeholder="'+(i===lie?'Your made-up statement…':'Something true about you…')+'"></div>').join("");
   body='<div class="box"><div class="truth-turn-name">'+esc(mine?.name||"Your turn")+'</div><p class="muted">Everyone can write at the same time. Add two truths and one lie, then tap Ready.</p>'+fields+'<button class="btn btn-dark" id="truthSubmitOnline">I’m Ready ✓</button></div>';
  }else body='<div class="box"><div class="truth-turn-name">You’re ready ✓</div><p class="muted">Your statements are saved. Waiting for the others to finish…</p></div>';
  body+='<div class="box"><h3>Ready players · '+readyIds.length+' / '+players.length+'</h3><div class="players">'+players.map(p=>'<div>'+esc(p.name||p.display_name)+' '+(readyIds.includes(p.id)?'✓ Ready':'Writing…')+'</div>').join('')+'</div>'+(s.isHost?'<button class="btn btn-dark" id="truthStartHost" '+(readyIds.length<1?'disabled':'')+'>Start game now →</button>':'<p class="muted">Game starts automatically when everyone is ready.</p>')+'</div>';
  shell(title,body);document.getElementById("truthSubmitOnline")?.addEventListener("click",()=>{const statements=[...play.querySelectorAll(".truth-input")].map(x=>x.value.trim());if(statements.some(x=>!x))return alert("Fill all three statements.");sendOnline("truth_submit",{statements,lieIndex:state.truthLieSlot});state.truthLieSlot=null;});document.getElementById("truthStartHost")?.addEventListener("click",()=>sendOnline("truth_start"));
 }else if(s.phase==="truth_vote"){
  const voterId=pub.voterOrder?.[Number(pub.voterIndex||0)],voter=players.find(p=>p.id===voterId),author=players.find(p=>p.id===pub.currentTruthAuthor);
  body='<div class="box"><p class="truth-author-label">STATEMENTS BY '+esc(author?.name||"Player")+'</p><div class="truth-turn-name">'+esc(voter?.name||"Player")+'</div>'+(voterId===me?'<p class="muted">Choose the statement you think is the lie.</p>'+(pub.currentStatements||[]).map((v,i)=>'<button class="truth-option" data-truth-online="'+i+'"><span>'+esc(v)+'</span></button>').join(""):'<p class="muted">Waiting for '+esc(voter?.name||"the next player")+' to vote…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll("[data-truth-online]").forEach(b=>b.onclick=()=>sendOnline("truth_vote",{index:Number(b.dataset.truthOnline)}));
 }else if(s.phase==="truth_reveal"){
  const r=pub.revealed||{};
  body='<div class="box"><div class="eyebrow">THE STATEMENTS BELONG TO</div><div class="truth-turn-name">'+esc(players.find(p=>p.id===r.authorId)?.name||"Player")+'</div>'+(r.statements||[]).map((v,i)=>'<div class="result truth-reveal '+(i===r.lieIndex?'truth-is-lie':'truth-is-true')+'"><b>'+(i===r.lieIndex?'LIE':'TRUTH')+'</b><span>'+esc(v)+'</span></div>').join("")+(r.votes||[]).map(v=>'<div class="result">'+esc(players.find(p=>p.id===v.id)?.name||"Player")+': '+(v.correct?'Correct guess':'Incorrect guess')+'</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="truthNextOnline">Next shuffled set →</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("truthNextOnline")?.addEventListener("click",()=>sendOnline("truth_next"));
 }else if(s.phase==="truth_done"){
  const scores=(pub.players||[]).slice().sort((a,b)=>(b.score||0)-(a.score||0)),top=scores[0]?.score||0;
  body='<div class="box"><div class="secret">'+(scores.filter(p=>(p.score||0)===top).length>1?'It’s a tie!':'🏆 '+esc(scores[0]?.name||"Winner")+' wins!')+'</div>'+scores.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+(p.score||0)+' correct guesses</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="scrabble_play"){
  const turnId=pub.order?.[Number(pub.turnIndex||0)],turnPlayer=players.find(p=>p.id===turnId),rack=priv.rack||[],myTurn=turnId===me,board=pub.board||Array.from({length:15},()=>Array(15).fill(null));
  state.onlineMove=state.onlineMove||[];
  const squares=board.map((row,r)=>row.map((cell,c)=>{const pending=state.onlineMove.find(t=>t.r===r&&t.c===c),placed=cell||pending,prem=premiumAt(r,c),center=r===7&&c===7,label=placed?esc(placed.letter)+(placed.blank?"·":""):center?"★":prem;return '<button type="button" class="sc-square '+(placed?'occupied':center?'center-star':prem.toLowerCase())+'" data-online-cell="'+r+','+c+'" '+(!myTurn||placed?'disabled':'')+' >'+label+'</button>';}).join("")).join("");
  const rackHtml=rack.map((l,i)=>'<button class="sc-tile '+(state.onlineSelected===i?'selected':'')+'" data-online-rack="'+i+'" '+(!myTurn||state.onlineMove.some(t=>t.rackIndex===i)?'disabled':'')+'>'+(l==="?"?"★":l)+'<small>'+(scrabbleValues[l]||0)+'</small></button>').join("");
  body='<div class="box sc-game"><div class="sc-scorebar">'+(pub.scores||[]).map(x=>'<span><b>'+esc(players.find(p=>p.id===x.id)?.name||"Player")+'</b> '+x.score+'</span>').join("")+'</div><p class="muted">Turn: '+esc(turnPlayer?.name||"Player")+' · Tile bag: '+Number(pub.bagCount||0)+'</p><div class="sc-board">'+squares+'</div><p><b>Your rack</b></p><div class="sc-rack">'+(myTurn?rackHtml:'<span class="muted">Waiting for '+esc(turnPlayer?.name||"player")+'…</span>')+'</div>'+(myTurn?'<p class="muted">Select a tile, then an empty square.</p><p class="muted">Pending: '+state.onlineMove.map(t=>esc(t.letter)).join(" · ")+'</p><div class="sc-actions"><button class="btn btn-light" id="scOnlineUndo">Undo last tile</button><button class="btn btn-light" id="scOnlineExchange" '+(state.onlineSelected==null||!pub.bagCount?'disabled':'')+'>Exchange selected tile</button><button class="btn btn-light" id="scOnlinePass">Pass turn</button><button class="btn btn-dark" id="scOnlineSubmit" '+(!state.onlineMove.length?'disabled':'')+'>Play word →</button></div>':'')+'</div>'+onlineModeration(s);
  shell(title,body);
  play.querySelectorAll('[data-online-rack]').forEach(b=>b.onclick=()=>{state.onlineSelected=Number(b.dataset.onlineRack);renderOnline();});
  play.querySelectorAll('[data-online-cell]').forEach(b=>b.onclick=()=>{if(state.onlineSelected==null)return alert("Select a tile first.");const [r,c]=b.dataset.onlineCell.split(",").map(Number);let letter=rack[state.onlineSelected],blank=letter==="?";if(blank){letter=(prompt("Blank tile: choose A–Z")||"").trim().toUpperCase();if(!/^[A-Z]$/.test(letter))return;}state.onlineMove.push({r,c,letter,rackIndex:state.onlineSelected,blank});state.onlineSelected=null;renderOnline();});
  document.getElementById("scOnlineUndo")?.addEventListener("click",()=>{const t=state.onlineMove.pop();if(t)state.onlineSelected=t.rackIndex;renderOnline();});
  document.getElementById("scOnlineExchange")?.addEventListener("click",()=>sendOnline("scrabble_exchange",{rackIndex:state.onlineSelected}));
  document.getElementById("scOnlinePass")?.addEventListener("click",()=>{state.onlineMove=[];sendOnline("scrabble_pass")});
  document.getElementById("scOnlineSubmit")?.addEventListener("click",()=>{const rows=new Set(state.onlineMove.map(t=>t.r)),cols=new Set(state.onlineMove.map(t=>t.c));if(rows.size>1&&cols.size>1)return alert("Place tiles in one straight line.");const horizontal=rows.size===1,dr=horizontal?0:1,dc=horizontal?1:0,sorted=[...state.onlineMove].sort((a,b)=>horizontal?a.c-b.c:a.r-b.r);let y=sorted[0].r,x=sorted[0].c;while(y-dr>=0&&x-dc>=0&&board[y-dr]?.[x-dc]){y-=dr;x-=dc;}const temp=board.map(row=>row.slice());state.onlineMove.forEach(t=>temp[t.r][t.c]={letter:t.letter,blank:t.blank});let sy=y,sx=x;while(sy-dr>=0&&sx-dc>=0&&temp[sy-dr]?.[sx-dc]){sy-=dr;sx-=dc;}let word="",coords=[];while(sy>=0&&sy<15&&sx>=0&&sx<15&&temp[sy][sx]){word+=temp[sy][sx].letter;coords.push([sy,sx]);sy+=dr;sx+=dc;}if(!scrabbleWordOK(word))return alert('"'+word+'" is not in the loaded word list.');const score=scrabbleScore(word,state.onlineMove,coords);const payload={placements:state.onlineMove.map(t=>({r:t.r,c:t.c,rackIndex:t.rackIndex,letter:t.letter})),board:temp,score};state.onlineMove=[];state.onlineSelected=null;sendOnline("scrabble_move",payload);});
 }else if(s.phase==="scrabble_done"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score);
  body='<div class="box"><div class="secret">'+esc(players.find(p=>p.id===scores[0]?.id)?.name||"Player")+' wins Scrabble!</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
}else if(s.phase==="trivia_question"){
  const answered=Number(priv.triviaAnsweredIndex)===Number(pub.questionIndex);
  const left=Math.max(0,30-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  body='<div class="box"><p class="muted">Question '+(Number(pub.questionIndex||0)+1)+' / 10 · Correct answer: 10 points. Fastest correct answer: +3 bonus. Time left: <b id="triviaTimer">'+left+'s</b></p><h2>'+esc(pub.question?.text||"Loading question…")+'</h2>'+(answered?'<div class="result">Your answer is locked. Waiting for the other players…</div>':'<div class="choice">'+(pub.question?.answers||[]).map((a,i)=>'<button data-trivia-answer="'+i+'">'+esc(a)+'</button>').join("")+'</div>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll("[data-trivia-answer]").forEach(b=>b.onclick=()=>sendOnline("trivia_answer",{answerIndex:Number(b.dataset.triviaAnswer)}));
 }else if(s.phase==="trivia_reveal"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score);
  body='<div class="box"><p class="muted">Question '+(Number(pub.questionIndex||0)+1)+' / 10 · Answer revealed</p><h2>'+esc(pub.question?.text||"Question")+'</h2><div class="secret">Correct answer: '+esc(pub.question?.answers?.[pub.correctIndex]||"—")+'</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="triviaNext">'+(Number(pub.questionIndex||0)>=9?'Show final scores':'Next question →')+'</button>':'<p class="muted">Waiting for host to continue…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("triviaNext")?.addEventListener("click",()=>sendOnline("trivia_next"));
 }else if(s.phase==="trivia_done"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score),top=scores[0]?.score??0,tied=scores.filter(x=>x.score===top);
  body='<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(players.find(p=>p.id===pub.winnerId)?.name||"Winner")+' wins Trivia Battle!')+'</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{try{await api("restart_room");await refreshOnline()}catch(e){alert(e.message)}});
 }else if(s.phase==="spy_round"){
  const isSpy=priv.role==="SPY";
  body='<div class="box"><h2>🕵️ Spyfall · Your secret card</h2><p class="muted">Only you can see this. Keep your screen private. Ask each other questions out loud to work out who the Spy is.</p><div class="secret">'+(isSpy?'YOU ARE THE SPY':esc(priv.location||"Secret location"))+'</div><p class="muted">'+(isSpy?'Blend in and try to discover the secret location. You may make one location guess.':'You know the location. Avoid saying it directly; ask questions that help identify the Spy.')+'</p>'+(isSpy?'<form id="spyGuessForm"><input id="spyLocationInput" maxlength="50" placeholder="Guess the secret location…"><button class="btn btn-dark" type="submit">Guess location</button></form>':'')+(s.isHost?'<button class="btn btn-dark" id="spyOpenVote">Open voting</button>':'<p class="muted">The host will open voting after the discussion.</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("spyGuessForm")?.addEventListener("submit",e=>{e.preventDefault();const guess=document.getElementById("spyLocationInput").value.trim();if(guess)sendOnline("spy_guess_location",{location:guess});});document.getElementById("spyOpenVote")?.addEventListener("click",()=>sendOnline("spy_open_vote"));
 }else if(s.phase==="spy_voting"){
  const voted=!!priv.spyVoted;
  body='<div class="box"><h2>🗳️ Who is the Spy?</h2><p class="muted">Everyone votes once. Choose another player you suspect.</p>'+(voted?'<div class="result">Your vote is locked. Waiting for the other players…</div>':onlineChoice(players,()=>{},me))+'</div>'+onlineModeration(s);
  shell(title,body);if(!voted)bindOnlineChoices(id=>sendOnline("spy_vote",{targetId:id}));
 }else if(s.phase==="spy_done"){
  body='<div class="box"><div class="secret">'+(pub.winner==="Group"?'The group wins!':'The Spy wins!')+'</div><div class="result">Secret location: '+esc(pub.location||"—")+'</div><div class="result">Spy: '+esc(players.find(p=>p.id===pub.spyId)?.name||"Unknown")+'</div><p class="muted">'+(pub.spyFound?'The group correctly identified the Spy.':pub.spyWon?'The Spy guessed the location correctly.':'The group did not identify the Spy.')+'</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{try{await api("restart_room");await refreshOnline()}catch(e){alert(e.message)}});
 }else if(s.phase==="draw_choose"){
  body='<div class="box"><h2>🎨 Your drawing turn</h2><p class="muted">Only you can see these three words. Choose one, then draw it without writing letters or numbers.</p>'+(pub.drawerId===me?(priv.wordChoices||[]).map(w=>'<button class="draw-word-choice" data-word="'+esc(w)+'">'+esc(w)+'</button>').join(''):'<p class="muted">Waiting for '+esc(players.find(p=>p.id===pub.drawerId)?.name||"the drawer")+' to choose a word…</p>')+'</div>'+onlineModeration(s);shell(title,body);play.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>sendOnline("draw_choose_word",{word:b.dataset.word}));
 }else if(s.phase==="draw_playing"){
  const left=Math.max(0,90-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  body='<div class="box"><h2>'+esc(players.find(p=>p.id===pub.drawerId)?.name||"Drawer")+' is drawing</h2><p class="muted">Time left: <b id="drawTimer">'+left+'s</b> · Guess the word!</p><div class="draw-tools"><button type="button" data-color="#24222a" class="active">Black</button><button type="button" data-color="#e34c72">Pink</button><button type="button" data-color="#3976c8">Blue</button><button type="button" data-color="#31956a">Green</button><button type="button" data-color="#f0a42a">Orange</button><button type="button" id="drawClear">Clear</button></div><canvas id="drawCanvas" class="draw-canvas" width="800" height="600" aria-label="Shared drawing canvas"></canvas>'+(pub.drawerId===me?'<p class="muted">Draw here. Your secret word: <b>'+esc(priv.chosenWord||"")+'</b></p>':'<form id="drawGuessForm" class="draw-guess-row"><input id="drawGuessInput" maxlength="50" placeholder="Type your guess…" autocomplete="off"><button class="btn btn-dark" type="submit">Guess</button></form>')+'</div>'+onlineModeration(s);
  shell(title,body);
  const canvas=document.getElementById('drawCanvas'),ctx=canvas.getContext('2d');ctx.lineCap='round';ctx.lineJoin='round';ctx.fillStyle='#fff';ctx.fillRect(0,0,800,600);
  const paint=st=>{if(!Array.isArray(st.points)||!st.points.length)return;ctx.strokeStyle=st.color||'#24222a';ctx.lineWidth=st.width||7;ctx.beginPath();st.points.forEach((p,i)=>{const x=p.x*800,y=p.y*600;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});if(st.points.length===1)ctx.lineTo(st.points[0].x*800+.1,st.points[0].y*600+.1);ctx.stroke()};
  (pub.strokes||[]).forEach(paint);
  let color='#24222a',points=[],drawing=false;
  play.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{color=b.dataset.color;play.querySelectorAll('[data-color]').forEach(x=>x.classList.toggle('active',x===b));});
  if(pub.drawerId===me){
   const pos=e=>{const r=canvas.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))}};
   canvas.onpointerdown=e=>{drawing=true;window.__fdDrawing=true;points=[pos(e)];canvas.setPointerCapture(e.pointerId);ctx.strokeStyle=color;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(points[0].x*800,points[0].y*600)};
   canvas.onpointermove=e=>{if(!drawing)return;const p=pos(e);points.push(p);ctx.lineTo(p.x*800,p.y*600);ctx.stroke()};
   canvas.onpointerup=async()=>{if(!drawing)return;drawing=false;window.__fdDrawing=false;if(points.length>1)await sendOnline('draw_stroke',{points,color,width:7});else await refreshOnline();};
   canvas.onpointercancel=()=>{drawing=false;window.__fdDrawing=false;};
   document.getElementById('drawClear').onclick=()=>sendOnline('draw_clear');
  }
  const gf=document.getElementById('drawGuessForm');if(gf)gf.onsubmit=e=>{e.preventDefault();const v=document.getElementById('drawGuessInput').value.trim();if(v)sendOnline('draw_guess',{guess:v});};
  const timer=document.getElementById('drawTimer');if(left<=0&&s.isHost)sendOnline('draw_timeout');else if(timer)timer.textContent=left+'s';
 }else if(s.phase==="draw_reveal"){
  body='<div class="box"><h2>Round result</h2><div class="secret">'+esc(pub.answer||"Word revealed")+'</div><p class="result">'+(pub.winnerId?esc(players.find(p=>p.id===pub.winnerId)?.name||"Player")+' guessed correctly!':'Time is up — nobody guessed it.')+'</p><p class="muted">Round complete.</p>'+(s.isHost?'<button class="btn btn-dark" id="drawNext">Next drawer →</button>':'<p class="muted">Waiting for the host to continue…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById('drawNext')?.addEventListener('click',()=>sendOnline('draw_next'));
 }else if(s.phase==="draw_done"){
  body='<div class="box"><h2>Draw & Guess finished!</h2><p>Everyone has had a drawing turn. Nice game!</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to rematch…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById('restartOnline')?.addEventListener('click',async()=>{await api('restart_room');await refreshOnline()});
 
  const card=s.phase==="cards"?(priv.word||"Loading private card…"):({Killer:"🔴 KILLER",Doctor:"🩺 DOCTOR",Detective:"🕵️ DETECTIVE",Civilian:"👤 CIVILIAN"}[priv.role]||"Loading role…");
  const readyType=s.phase==="cards"?"imposter_ready":"mafia_ready";
  body='<div class="box"><p class="muted">Only you can see this private card. Do not show your screen to anyone.</p><div class="secret">'+esc(card)+'</div><button class="btn btn-dark" id="onlineReady">I’m ready — hide card</button></div>'+onlineModeration(s);
  shell(title,body);document.getElementById("onlineReady").onclick=()=>sendOnline(readyType);
 }else if(s.phase==="imposter_describe"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current);
  body='<div class="box"><h2>'+esc(who?.name||"Player")+'’s description turn</h2><p class="muted">Describe the secret out loud without saying the word. The Imposter must also describe and try to infer it.</p>'+(current===me?'<button class="btn btn-dark" id="onlineDone">Description done →</button>':'<p>Waiting for the current player…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("onlineDone")?.addEventListener("click",()=>sendOnline("imposter_description_done"));
 }else if(s.phase==="imposter_decision"){
  body='<div class="box"><h2>Discussion complete</h2><p>Host chooses whether to vote now or have one more description round.</p>'+(s.isHost?'<button class="btn btn-dark" id="voteNow">Vote now</button><button class="btn btn-light" id="moreRound">One more round</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);
  document.getElementById("voteNow")?.addEventListener("click",()=>sendOnline("imposter_open_vote"));document.getElementById("moreRound")?.addEventListener("click",()=>sendOnline("imposter_more_round"));
 }else if(s.phase==="imposter_voting"||s.phase==="imposter_revote"){
  body='<div class="box"><h2>'+(s.phase==="imposter_revote"?"Revote":"Vote for the Imposter")+'</h2><p class="muted">Choose one active player. Your vote is private.</p>'+onlineChoice(players,()=>{},me)+'</div>'+onlineModeration(s);shell(title,body);bindOnlineChoices(id=>sendOnline("imposter_vote",{targetId:id}));
 }else if(s.phase==="imposter_done"){
  body='<div class="box"><div class="secret">Group word: '+esc(pub.secretWord||"—")+'</div><p>Imposter word: '+esc(pub.secretImposterWord||"—")+'</p><div class="result">'+esc(players.find(p=>p.id===pub.imposterId)?.name||"Imposter")+' was the Imposter.</div><div class="result">'+esc(pub.winner||"")+' win!</div>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="fruit"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current),hand=priv.hand||[];
  body='<div class="box"><h2>'+esc(who?.name||"Player")+'’s turn</h2>'+(current===me?'<p class="muted">Choose one chit to pass face-down to the next player.</p><div class="choice">'+hand.map((f,i)=>'<button data-fruit-index="'+i+'">'+esc(f)+'</button>').join('')+'</div><button class="btn btn-light" id="fruitStopOnline">Stop my attempt & reveal my chits</button>':'<p class="muted">Waiting for '+esc(who?.name||"player")+' to pass one chit or stop.</p>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll('[data-fruit-index]').forEach(b=>b.onclick=()=>sendOnline("fruit_pass",{index:Number(b.dataset.fruitIndex)}));document.getElementById("fruitStopOnline")?.addEventListener("click",()=>sendOnline("fruit_stop"));
 }else if(s.phase==="fruit_done"){
  body='<div class="box"><h2>Collect Fruits finished</h2>'+(pub.winnerId?'<div class="result">'+esc(players.find(p=>p.id===pub.winnerId)?.name||"Player")+' collected a full set and wins!</div>':'<div class="result">No full set was collected.</div>')+(pub.revealedCollections||[]).map(x=>'<p>'+esc(players.find(p=>p.id===x.playerId)?.name||"Player")+': '+esc((x.chits||[]).join(" "))+'</p>').join('')+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="burn_question"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current);
  const nextId=pub.order?.[(Number(pub.turnIndex||0)+1)%(pub.order?.length||1)],nextPlayer=players.find(p=>p.id===nextId);
  body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(who?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PASS PHONE TO</small><strong>'+esc(nextPlayer?.name||"Player")+'</strong></div></div>'+(current===me?'<p class="muted">Write a question for '+esc(nextPlayer?.name||"the adjacent player")+'. Only that player receives it privately.</p><textarea id="burnQOnline" rows="3" placeholder="Who in this group always…?"></textarea><button class="btn btn-dark" id="burnAskOnline">Send private question →</button>':'<p class="muted">Waiting for '+esc(who?.name||"the questioner")+' to send a question for '+esc(nextPlayer?.name||"the next player")+'…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("burnAskOnline")?.addEventListener("click",()=>sendOnline("burn_question",{question:document.getElementById("burnQOnline").value}));
 }else if(s.phase==="burn_pick"){
  const asker=players.find(p=>p.id===pub.askerId),target=players.find(p=>p.id===pub.targetId);
  if(me===pub.targetId)body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>YOUR TURN · PHONE WITH</small><strong>'+esc(target?.name||"You")+'</strong></div></div><p><b>Private question:</b></p><div class="secret" style="font-size:19px">'+esc(priv.incomingQuestion||"")+'</div><p class="muted">Choose who the question is about. Heads and Tails each have a 50% chance.</p>'+onlineChoice(players,()=>{})+'</div>';
  else body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(target?.name||"Player")+'</strong></div></div><p class="muted">Waiting for '+esc(target?.name||"the adjacent player")+' to make their private choice…</p></div>';
  body+=onlineModeration(s);shell(title,body);if(me===pub.targetId)bindOnlineChoices(id=>sendOnline("burn_pick",{chosenId:id}));
 }else if(s.phase==="burn_reveal"){
  const reveal=priv.burnReveal;
  let coinFlipping=false;if(reveal){const coinKey=String(s.roomId||s.code)+":"+pub.turnIndex+":"+pub.askerId;if(coinKey!==burnCoinKey){burnCoinKey=coinKey;burnCoinStartedAt=Date.now()}coinFlipping=Date.now()-burnCoinStartedAt<2500;}const asker=players.find(p=>p.id===pub.askerId),target=players.find(p=>p.id===pub.targetId);body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(target?.name||"Player")+'</strong></div></div>'+(reveal?(coinMarkup(reveal.heads,coinFlipping)+(coinFlipping?'<p class="muted">The coin is flipping…</p>':'<div class="result">'+(reveal.heads?esc(players.find(p=>p.id===reveal.chosenId)?.name||"Selected player")+" was selected.":"The answer stays secret 🤫")+'</div>')+(reveal.repeated&&!coinFlipping?'<div class="result fire-pop">🔥 The bridge is burning!</div>':'')):'<p class="muted">Private result is visible only to the questioner and adjacent player.</p>')+(me===pub.askerId&&!coinFlipping?'<button class="btn btn-dark" id="burnNextOnline">Next turn →</button>':'')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("burnNextOnline")?.addEventListener("click",()=>sendOnline("burn_next"));
 }else if(s.phase==="burn_done"){
  body='<div class="box"><h2>🔥 Burning Bridges ended</h2><p>The room has fewer than 5 active players, so the game has ended.</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="mafia_kill"||s.phase==="mafia_doctor"||s.phase==="mafia_detective"){
  const role=priv.role,required=s.phase==="mafia_kill"?"Killer":s.phase==="mafia_doctor"?"Doctor":"Detective",action=s.phase==="mafia_kill"?"killer_target":s.phase==="mafia_doctor"?"doctor_save":"detective_guess";
  const roleMatches=role===required;
  body='<div class="box"><h2>'+(s.phase==="mafia_kill"?"🌙 Killer turn":s.phase==="mafia_doctor"?"🩺 Doctor turn":"🕵️ Detective turn")+'</h2>'+(roleMatches?'<p class="muted">'+(required==="Killer"?"Choose the person to target.":required==="Doctor"?"Choose one person to save, including yourself.":"Guess who you think is a Killer.")+'</p>'+onlineChoice(players,()=>{}):'<p class="muted">Your role does not act in this phase. Keep your role secret.</p>')+'</div>'+onlineModeration(s);shell(title,body);if(roleMatches)bindOnlineChoices(id=>sendOnline(action,{targetId:id}));
 }else if(s.phase==="mafia_discussion"){
  const left=Math.max(0,Math.ceil(((pub.discussionEndsAt||Date.now())-Date.now())/1000));if(left<=0&&s.isHost&&autoEndedRound!==pub.round){autoEndedRound=pub.round;setTimeout(()=>sendOnline('mafia_discussion_done'),0)}
  const chat=s.chat||[];
  body='<div class="box">'+(pub.result||[]).map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<h2>💬 Discussion · '+String(Math.floor(left/60)).padStart(2,"0")+':'+String(left%60).padStart(2,"0")+'</h2><p class="muted">Discuss who seems suspicious. Do not reveal your role.</p><div class="arcade-chat">'+chat.map(m=>'<p><b>'+esc(players.find(p=>p.id===m.playerId)?.name||"Player")+'</b>: '+esc(m.text)+'</p>').join('')+'</div><div class="arcade-row"><input id="mafChatInput" maxlength="300" placeholder="Write a message…"><button class="btn btn-light" id="mafChatSend">Send</button></div>'+(s.isHost?'<button class="btn btn-dark" id="endTalk">End discussion & vote</button>':'')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("mafChatSend")?.addEventListener("click",()=>{const text=document.getElementById("mafChatInput").value.trim();if(text)sendOnline("chat_message",{text})});document.getElementById("endTalk")?.addEventListener("click",()=>sendOnline("mafia_discussion_done"));
 }else if(s.phase==="mafia_vote"){
  body='<div class="box"><h2>🗳️ Vote out a player</h2><p class="muted">Choose one active player. Your vote is private.</p>'+onlineChoice(players,()=>{},me)+'</div>'+onlineModeration(s);shell(title,body);bindOnlineChoices(id=>sendOnline("mafia_vote",{targetId:id}));
 }else if(s.phase==="mafia_done"){
  body='<div class="box">'+(pub.result||[]).map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<div class="secret">🏆 '+esc(pub.winner||"")+' win!</div><h2>All roles revealed</h2>'+players.map(p=>'<div class="result">'+esc(p.name)+' · '+esc(p.role||"Unknown")+(p.active===false?' · eliminated':'')+'</div>').join('')+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else{
  body='<div class="box"><p class="muted">Waiting for the next game phase…</p></div>'+onlineModeration(s);shell(title,body);
 }
 bindModeration();renderingOnline=false;
}

play.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!window.FriendDeckPlayArcadeSound)return;window.FriendDeckPlayArcadeSound(state?.id,state?.phase);});
hub.addEventListener('click',e=>{const help=e.target.closest('[data-help]');if(help){e.preventDefault();showGameGuide(help.dataset.help);return;}const b=e.target.closest('[data-game]');if(!b)return;e.preventDefault();openGameMode(b.dataset.game);});
try{
 const saved=JSON.parse(sessionStorage.getItem("friendArcadeSession")||"null");
 const game=saved&&games.find(g=>g[0]===saved.gameType);
 if(saved&&saved.roomId&&saved.token&&game){
  online={...saved,snapshot:null,privateState:{}};lastRenderedSnapshot="";
  state={id:game[0],title:game[2],min:game[3],max:game[4]};
  show("arcadePlay");
  refreshOnline().then(()=>{if(online&&!pollHandle)pollHandle=setInterval(refreshOnline,1300);});
 }
}catch{clearOnlineSession();}
})();{const s=state;s.tdOrder=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.tdUsed=[];s.tdRound=0;s.tdCurrent=null;s.tdChoice=null;s.tdPrompt=null;truthDareSpin()}
function truthDareSpin(){const s=state,remaining=s.tdOrder.filter(id=>!s.tdUsed.includes(id));if(!remaining.length){s.tdUsed=[];}const pool=s.tdOrder.filter(id=>!s.tdUsed.includes(id));const id=pool[Math.floor(Math.random()*pool.length)];s.tdCurrent=s.players.find(p=>p.id===id);s.tdUsed.push(id);s.tdChoice=null;s.tdPrompt=null;truthDareRender(true)}
function truthDareRender(spinning){const s=state,p=s.tdCurrent;if(!p)return;const names=s.players.map(x=>'<span class="td-name">'+esc(x.name)+'</span>').join('');const picked=spinning?'<div class="td-bottle">🍾</div><div class="td-picked">Bottle points to <strong>'+esc(p.name)+'</strong>!</div>':'';
let body='<div class="box td-stage"><p class="muted">Round '+(s.tdRound+1)+' · '+s.players.length+' players</p><div class="td-wheel">'+names+'<div class="td-bottle">🍾</div></div>'+picked;
if(!s.tdChoice){body+='<h2 class="td-picked">'+esc(p.name)+', choose your card</h2><div class="choice"><button id="tdTruth" class="td-card">💭 TRUTH</button><button id="tdDare" class="td-card">⚡ DARE</button></div><p class="muted">You can always pass on a prompt. Keep it fun and respectful.</p>';}
else{body+='<div class="td-prompt"><small>'+s.tdChoice.toUpperCase()+' · '+esc(p.name)+'</small><h2>'+esc(s.tdPrompt)+'</h2><p class="muted">'+(s.tdChoice==='truth'?'Answer out loud.':'Complete the dare in front of everyone.')+'</p></div><button class="btn btn-dark" id="tdNext">Next spin →</button>';}
body+='</div>';shell('Truth or Dare',body);
const truth=document.getElementById('tdTruth'),dare=document.getElementById('tdDare');if(truth)truth.onclick=()=>truthDareChoose('truth');if(dare)dare.onclick=()=>truthDareChoose('dare');const next=document.getElementById('tdNext');if(next)next.onclick=()=>{s.tdRound++;truthDareSpin()};}
function truthDareChoose(type){const s=state;s.tdChoice=type;const list=type==='truth'?tdTruths:tdDares;s.tdPrompt=list[Math.floor(Math.random()*list.length)];truthDareRender(false)}
function begin(){let s=state;s.hostId=s.players[0].id;if(s.id==='truth_dare')return truthDareStart();if(s.id==='two_truths')return twoTruthsStart();if(s.id==='scrabble')return scrabbleStart();if(s.id==='burning_bridges'){s.order=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.turn=0;s.round=1;burnAsk()}if(s.id==='collect_fruits'){let n=s.players.length;s.fruitSetSize=n;let fruit=['🍎','🍌','🍇','🍊','🍓','🍉','🥝','🍍','🥭','🍒','🍐','🫐','🍋','🥥','🍑','🍈','🌽','🥕','🥑','🍅'].slice(0,n),deck=fruit.flatMap(f=>Array(n).fill(f)).sort(()=>Math.random()-.5);s.players.forEach((p,i)=>p.hand=[]);deck.forEach((fruit,i)=>s.players[i%n].hand.push(fruit));s.done=[];fruitTurn()}if(s.id==='imposter'){const pairs=[['Dolphin','Whale'],['Neymar Jr.','Mbappé'],['Pizza','Burger'],['Kuromi','Hello Kitty'],['Tiger','Lion'],['Minecraft','Roblox'],['Ferrari','Lamborghini'],['Penguin','Panda'],['Sushi','Ramen'],['Guitar','Piano'],['Football','Basketball'],['Moon','Sun'],['Mango','Peach'],['Spider-Man','Batman'],['Eiffel Tower','Big Ben'],['Taylor Swift','Billie Eilish'],['Coconut','Pineapple']];const pair=pairs[Math.floor(Math.random()*pairs.length)];s.word=pair[0];s.imposterWord=pair[1];s.imposter=s.players[Math.floor(Math.random()*s.players.length)].id;s.turn=0;s.votes={};impCard()}if(s.id==='mafia'){let k=Number(document.getElementById('killerCount').value),roles=['Killer','Doctor','Detective',...Array(k-1).fill('Killer'),...Array(s.players.length-k-2).fill('Civilian')].sort(()=>Math.random()-.5);s.players.forEach((p,i)=>p.role=roles[i]);s.round=1;s.killed=[];s.turn=0;mafiaCard()}}

const scrabbleValues={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10};
const scrabbleBag=()=>{const counts={A:9,B:2,C:2,D:4,E:12,F:2,G:3,H:2,I:9,J:1,K:1,L:4,M:2,N:6,O:8,P:2,Q:1,R:6,S:4,T:6,U:4,V:2,W:2,X:1,Y:2,Z:1,"?":2};return Object.entries(counts).flatMap(([l,n])=>Array(n).fill(l));};
const premium={TW:[[0,0],[0,7],[0,14],[7,0],[7,14],[14,0],[14,7],[14,14]],DW:[[1,1],[2,2],[3,3],[4,4],[7,7],[10,10],[11,11],[12,12],[13,13],[1,13],[2,12],[3,11],[4,10],[10,4],[11,3],[12,2],[13,1]],TL:[[1,5],[1,9],[5,1],[5,5],[5,9],[5,13],[9,1],[9,5],[9,9],[9,13],[13,5],[13,9]],DL:[[0,3],[0,11],[2,6],[2,8],[3,0],[3,7],[3,14],[6,2],[6,6],[6,8],[6,12],[7,3],[7,11],[8,2],[8,6],[8,8],[8,12],[11,0],[11,7],[11,14],[12,6],[12,8],[14,3],[14,11]]};
const premiumAt=(r,col)=>Object.entries(premium).find(([k,a])=>a.some(([y,x])=>y===r&&x===col))?.[0]||"";
const starterWords=new Set(("a an am as at be by do go he if in is it me my no of oh on or ox so to up us we ad ah ai al ar ba bi bo da de ed ef eh el em en er es et ex fa fe gi ha hi hm ho id jo ka ki la li lo ma mi mm mo mu na ne nu od oe oi om op os ow pa pe pi po qi re sh si ta ti uh um un ut ya ye yo za ace act add age ago aid aim air ale all and ant any ape apt arc are ark arm art ash ask ate awe axe bad bag ban bar bat bay bed bee beg bet bid big bin bit boa bob bog boo bow box boy bud bug bun bus buy cab can cap car cat cob cod cog cop cot cow coy cry cub cup cut dab dad dam day den dew did die dig dim dip dog dot dry due dug ear eat ebb eco egg ego elf elk elm end era eve ewe eye fad fan far fat fax fay fed fee few fib fig fin fir fit fix flu fly foe fog for fox fry fun fur gap gas gel gem get gig gin god got gum gun gut guy gym had ham has hat hay hem hen her hid him hip his hit hob hog hop hot how hub hue hug hum hut ice icy ill imp ink inn ion ire irk its ivy jam jar jaw jay jet jew jig job jog jot joy jug jut keg ken key kid kin kit lab lad lag lap law lay lea led leg let lid lie lip lit lob log lot low lug mad man map mat max may men met mid mix mob mod mop mow mud mug mum nab nag nap nay net new nib nil nip nit nod nor not now nun nut oak oar oat odd ode off oft ohm oil old one opt orb ore our out owe owl own pad pal pan pap par pat paw pay pea peg pen per pet pew pie pig pin pit ply pod pop pot pro pry pub pug pun pup pus put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod roe rot row rub rue rug rum run rye sad sag sap sat saw say sea see set sew she shy sin sip sir sis sit six ski sky sly sob sod son sop sow soy spa spy sub sue sum sun tab tad tag tan tap tar tax tea ten the thy tic tie tin tip toe ton too top toy try tub tug two use van vat vet vex via vie vim vow wag war was wax way web wed wee wet who why wig win wit woe won wow yak yam yap yaw yea yen yes yet yin you zap zen zip").split(/\s+/));
let scrabbleLexicon=new Set(starterWords);
let scrabbleLexiconSource="built-in starter list";
async function scrabbleLoadLexicon(){
 try{
  const response=await fetch("./scrabble-dictionary.txt",{cache:"no-store"});
  if(!response.ok)return;
  const raw=await response.text(),words=raw.toUpperCase().split(/[\s,;]+/).filter(w=>/^[A-Z]{2,15}$/.test(w));
  if(words.length>=14000){words.forEach(word=>scrabbleLexicon.add(word));scrabbleLexiconSource="CSW24 new-word supplement + expanded English word list";}
 }catch(e){console.info("Optional Scrabble word list unavailable; using starter list.");}
}
const scrabbleWordOK=w=>{const word=String(w||"").trim().toUpperCase();return word==="LIE"||scrabbleLexicon.has(word);};
function scrabbleDraw(p,n){for(let i=0;i<n&&state.bag.length;i++)p.rack.push(state.bag.pop());}
function scrabbleStart(){
 const s=state;s.phase="scrabble_play";s.board=Array.from({length:15},()=>Array(15).fill(null));s.bag=scrabbleBag().sort(()=>Math.random()-.5);
 s.players.forEach(p=>{p.rack=[];p.score=0;});s.players.forEach(p=>scrabbleDraw(p,7));
 s.turn=0;s.passCount=0;s.move=[];s.selected=null;s.scrabbleEnded=false;
 scrabbleLoadLexicon().then(()=>{if(state===s&&s.phase==="scrabble_play")scrabbleRender(false);});
 scrabbleRender(true);
}
function scrabbleTileAt(r,col){return state.move.find(t=>t.r===r&&t.c===col)||state.board[r][col];}
function scrabbleLine(r,col,dr,dc){
 let y=r,x=col;while(y-dr>=0&&y-dr<15&&x-dc>=0&&x-dc<15&&state.board[y-dr][x-dc]){y-=dr;x-=dc;}
 const coords=[],letters=[];while(y>=0&&y<15&&x>=0&&x<15){const t=scrabbleTileAt(y,x);if(!t)break;coords.push([y,x]);letters.push(t.letter);y+=dr;x+=dc;}
 return {coords,word:letters.join("")};
}
function scrabbleScore(word,tiles,coords){
 let sum=0,mult=1;
 for(let i=0;i<word.length;i++){
  const [r,col]=coords[i],tile=tiles.find(t=>t.r===r&&t.c===col),letter=word[i];
  let value=tile?.blank?0:(scrabbleValues[letter]||0);
  if(tile){const p=premiumAt(r,col);if(p==="DL")value*=2;if(p==="TL")value*=3;if(p==="DW")mult*=2;if(p==="TW")mult*=3;}
  sum+=value;
 }
 return sum*mult;
}
function scrabbleRender(showRules=false){
 const s=state,p=s.players[s.turn];if(!p)return;
 const squares=s.board.map((row,r)=>row.map((cell,col)=>{
  const pending=s.move.find(t=>t.r===r&&t.c===col),placed=cell||pending,prem=premiumAt(r,col);
  const center=r===7&&col===7;
  const label=placed?esc(placed.letter)+(placed.blank?"·":""):center?"":prem;
  const cls=placed?"occupied":center?"center-star":prem.toLowerCase();
  return '<button type="button" class="sc-square '+cls+'" data-cell="'+r+','+col+'" '+(placed?'disabled':'')+' aria-label="Row '+(r+1)+' column '+(col+1)+'">'+label+'</button>';
 }).join("")).join("");
 const rack=p.rack.map((l,i)=>'<button class="sc-tile '+(s.selected===i?'selected':'')+'" data-rack="'+i+'" '+(s.move.some(t=>t.rackIndex===i)?'disabled':'')+'>'+(l==="?"?"★":l)+'<small>'+(scrabbleValues[l]||0)+'</small></button>').join("");
 const pending=s.move.map(t=>t.letter+" → "+(t.r+1)+","+(t.c+1)).join(" · ");
 shell("🟩 Scrabble · "+esc(p.name),'<div class="box sc-game"><div class="sc-scorebar">'+s.players.map(x=>'<span><b>'+esc(x.name)+'</b> '+x.score+'</span>').join("")+'</div><p class="muted">Turn '+(s.turn+1)+' / '+s.players.length+' · Tile bag: '+s.bag.length+' · '+esc(scrabbleLexiconSource)+'</p><div class="sc-board">'+squares+'</div><p><b>Your rack</b></p><div class="sc-rack">'+rack+'</div><label class="muted">Direction for this turn <select id="scDirection"><option value="h">Horizontal →</option><option value="v">Vertical ↓</option></select></label><p class="muted">'+(s.selected==null?'Select a tile, then an empty board square.':"Selected tile: "+(p.rack[s.selected]==="?"?"Blank tile":"Letter "+p.rack[s.selected]))+'</p><p class="muted">Pending: '+esc(pending||"No tiles placed")+'</p><div class="sc-actions"><button class="btn btn-light" id="scUndo" '+(!s.move.length?'disabled':'')+'>Undo last tile</button><button class="btn btn-light" id="scExchange" '+(s.selected==null||s.bag.length<1?'disabled':'')+'>Exchange selected tile</button><button class="btn btn-light" id="scPass">Pass turn</button><button class="btn btn-dark" id="scSubmit" '+(!s.move.length?'disabled':'')+'>Play word →</button></div></div>');
 play.querySelectorAll("[data-rack]").forEach(b=>b.onclick=()=>{s.selected=Number(b.dataset.rack);scrabbleRender();});
 play.querySelectorAll("[data-cell]").forEach(b=>b.onclick=()=>{
  if(s.selected==null)return alert("Choose a tile first.");
  const [r,col]=b.dataset.cell.split(",").map(Number);if(scrabbleTileAt(r,col))return;
  let letter=p.rack[s.selected],blank=letter==="?";
  if(blank){letter=(prompt("Blank tile: choose a letter A–Z")||"").trim().toUpperCase();if(!/^[A-Z]$/.test(letter))return;}
  s.move.push({r,c:col,letter,rackIndex:s.selected,blank});s.selected=null;scrabbleRender();
 });
 document.getElementById("scUndo").onclick=()=>{const t=s.move.pop();if(t)s.selected=t.rackIndex;scrabbleRender();};
 document.getElementById("scExchange").onclick=()=>{
  if(s.selected==null||!s.bag.length)return;
  const old=p.rack.splice(s.selected,1)[0];const drawn=s.bag.pop();if(drawn)p.rack.push(drawn);s.bag.push(old);s.bag.sort(()=>Math.random()-.5);
  s.selected=null;s.move=[];s.passCount=0;s.turn=(s.turn+1)%s.players.length;scrabbleRender();
 };
 document.getElementById("scPass").onclick=()=>{
  s.move=[];s.selected=null;s.passCount++;if(s.passCount>=s.players.length*2)return scrabbleEnd();
  s.turn=(s.turn+1)%s.players.length;scrabbleRender();
 };
 document.getElementById("scSubmit").onclick=()=>scrabbleCommit();
 if(showRules)scrabbleRulesPopup();
}
function scrabbleRulesPopup(){
 const overlay=document.createElement("div");overlay.className="sc-rules-overlay";
 overlay.innerHTML='<section class="sc-rules"><h2>Scrabble · Quick rules</h2><p><b>🟥 TW — Triple Word:</b> total word score × 3.</p><p><b>🌸 DW — Double Word:</b> total word score × 2.</p><p><b>🟦 TL — Triple Letter:</b> that new letter × 3.</p><p><b>🩵 DL — Double Letter:</b> that new letter × 2.</p><p>Each player starts with 7 random tiles. First word covers the centre star. Build one straight line and connect to existing tiles. Every new word must be valid. Premium squares only count the first time a tile is placed. Use all 7 tiles for a +50 bonus.</p><p><b>Dictionary:</b> '+esc(scrabbleLexiconSource)+'. An official tournament list needs its licensed word file installed.</p><button class="btn btn-dark" id="scRulesOK">Got it — start playing</button></section>';
 document.body.append(overlay);document.getElementById("scRulesOK").onclick=()=>overlay.remove();
}
function scrabbleCommit(){
 const s=state,p=s.players[s.turn],move=s.move;if(!move.length)return;
 const rows=new Set(move.map(t=>t.r)),cols=new Set(move.map(t=>t.c));
 if(rows.size>1&&cols.size>1)return alert("All new tiles must be placed in one straight line.");
 let horizontal=rows.size===1;
 if(rows.size===1&&cols.size===1){
  const t=move[0],h=scrabbleLine(t.r,t.c,0,1),v=scrabbleLine(t.r,t.c,1,0);
  if(h.coords.length<2&&v.coords.length>1)horizontal=false;
  else if(v.coords.length<2&&h.coords.length>1)horizontal=true;
  else horizontal=document.getElementById("scDirection")?.value!=="v";
 }
 const dr=horizontal?0:1,dc=horizontal?1:0;
 const sorted=move.slice().sort((a,b)=>horizontal?a.c-b.c:a.r-b.r);
 let y=sorted[0].r,x=sorted[0].c;
 while(y-dr>=0&&x-dc>=0&&s.board[y-dr]?.[x-dc]){y-=dr;x-=dc;}
 const main=scrabbleLine(y,x,dr,dc);
 if(main.coords.length<2)return alert("Your move must create a word of at least two letters.");
 if(move.some(t=>!main.coords.some(([r,col])=>r===t.r&&col===t.c)))return alert("Your new tiles must all connect in one continuous line.");
 if(s.board.flat().every(cell=>!cell)){
  if(!move.some(t=>t.r===7&&t.c===7))return alert("Your first word must cover the centre star.");
 }else{
  const connected=main.coords.some(([r,col])=>s.board[r][col])||move.some(t=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dy,dx])=>s.board[t.r+dy]?.[t.c+dx]));
  if(!connected)return alert("Your word must connect to the existing board.");
 }
 const words=[{word:main.word,coords:main.coords}];
 const crossSeen=new Set();
 for(const t of move){
  const cross=scrabbleLine(t.r,t.c,horizontal?1:0,horizontal?0:1);
  if(cross.coords.length>1){
   const key=cross.coords.map(([r,col])=>r+","+col).join("|");
   if(!crossSeen.has(key)){crossSeen.add(key);words.push(cross);}
  }
 }
 for(const item of words)if(!scrabbleWordOK(item.word))return alert('"'+item.word+'" is not in the loaded word list. Check spelling or install the licensed Scrabble word list.');
 let score=words.reduce((sum,item)=>sum+scrabbleScore(item.word,move,item.coords),0);
 if(move.length===7)score+=50;
 move.forEach(t=>{s.board[t.r][t.c]={letter:t.letter,blank:t.blank};});
 move.map(t=>t.rackIndex).sort((a,b)=>b-a).forEach(i=>p.rack.splice(i,1));
 p.score+=score;s.passCount=0;scrabbleDraw(p,7-p.rack.length);s.move=[];s.selected=null;
 if(!s.bag.length&&!p.rack.length)return scrabbleEnd(p.id);
 s.turn=(s.turn+1)%s.players.length;scrabbleRender();
}
function scrabbleEnd(outPlayerId=null){
 const s=state;if(s.scrabbleEnded)return;s.scrabbleEnded=true;
 const remaining=p=>p.rack.reduce((sum,l)=>sum+(scrabbleValues[l]||0),0);
 if(outPlayerId){const finisher=s.players.find(p=>p.id===outPlayerId);let bonus=0;s.players.filter(p=>p.id!==outPlayerId).forEach(p=>{const value=remaining(p);p.score-=value;bonus+=value;});if(finisher)finisher.score+=bonus;}
 else s.players.forEach(p=>p.score-=remaining(p));
 const ranked=s.players.slice().sort((a,b)=>b.score-a.score),top=ranked[0]?.score??0,tied=ranked.filter(p=>p.score===top);
 shell("Scrabble · Match complete",'<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(tied[0]?.name||"Player")+' wins!')+'</div>'+ranked.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+p.score+' points</div>').join("")+'<button class="btn btn-dark" id="scAgain">Play again ↻</button><button class="btn btn-light" id="scHome">All games</button></div>');
 document.getElementById("scAgain").onclick=()=>{s.players.forEach(p=>{p.score=0;p.rack=[];});scrabbleStart();};
 document.getElementById("scHome").onclick=()=>show("arcadeHub");
}
function twoTruthsStart(){const s=state;s.turn=0;s.truthSets={};s.truthOrder=[];s.truthTurn=0;s.players.forEach(p=>p.score=0);twoTruthsWrite();}
function twoTruthsWrite(){
 const s=state;
 if(s.turn>=s.players.length){s.truthOrder=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.truthTurn=0;twoTruthsRound();return;}
 const p=s.players[s.turn];s.phase="truth_write";
 const lieSlot=Math.floor(Math.random()*3);
 const fields=[0,1,2].map(i=>'<div class="truth-write-row '+(i===lieSlot?'truth-write-lie':'truth-write-true')+'"><label>'+(i===lieSlot?'WRITE THE LIE HERE':'WRITE A TRUE STATEMENT')+'</label><input class="truth-input" maxlength="120" placeholder="'+(i===lieSlot?'Your made-up statement…':'Something true about you…')+'"></div>').join("");
 shell("Two Truths & One Lie",'<div class="box"><div class="truth-turn-name">'+esc(p.name)+'</div><p class="muted">It’s '+esc(p.name)+'’s turn. Write one lie in the red box and two true statements in the green boxes. Your name will be shown with the shuffled statements.</p>'+fields+'<button class="btn btn-dark" id="truthSubmit">Save & pass phone →</button></div>');
 document.getElementById("truthSubmit").onclick=()=>{
  const inputs=[...play.querySelectorAll(".truth-input")],statements=inputs.map(x=>x.value.trim());
  if(statements.some(x=>!x))return alert("Fill all three statements.");
  const order=[0,1,2].sort(()=>Math.random()-.5);
  s.truthSets[p.id]={statements:order.map(i=>statements[i]),lie:order.indexOf(lieSlot)};
  s.turn++;twoTruthsWrite();
 };
}
function twoTruthsRound(){
 const s=state;
 if(s.truthTurn>=s.truthOrder.length)return twoTruthsEnd();
 const authorId=s.truthOrder[s.truthTurn],author=s.players.find(p=>p.id===authorId),set=s.truthSets[authorId];
 if(!author||!set){s.truthTurn++;return twoTruthsRound();}
 s.voterOrder=s.players.filter(p=>p.id!==authorId).map(p=>p.id);
 s.voterIndex=0;s.votes={};twoTruthsVote(author,set);
}
function twoTruthsVote(author,set){
 const s=state;
 if(s.voterIndex>=s.voterOrder.length){
  s.players.forEach(p=>{if(s.votes[p.id]===set.lie)p.score=(p.score||0)+1;});
  const correct=s.players.filter(p=>p.id!==author.id&&s.votes[p.id]===set.lie).length;
  let revealOrder=[0,1,2].sort(()=>Math.random()-.5);while(revealOrder.every((v,i)=>v===i))revealOrder=[0,1,2].sort(()=>Math.random()-.5);
  const oldToNew=[0,0,0];revealOrder.forEach((oldIndex,newIndex)=>oldToNew[oldIndex]=newIndex);
  const revealSet={statements:revealOrder.map(i=>set.statements[i]),lie:oldToNew[set.lie]};
  const revealVotes={};Object.entries(s.votes).forEach(([id,index])=>revealVotes[id]=oldToNew[index]);
  shell("The lie is revealed",'<div class="box"><div class="eyebrow">THE STATEMENTS BELONG TO</div><div class="truth-turn-name">'+esc(author.name)+'</div>'+revealSet.statements.map((v,i)=>'<div class="result truth-reveal '+(i===revealSet.lie?'truth-is-lie':'truth-is-true')+'"><b>'+(i===revealSet.lie?'LIE':'TRUTH')+'</b><span>'+esc(v)+'</span></div>').join("")+'<p class="muted">'+correct+' of '+s.voterOrder.length+' players spotted the lie.</p>'+s.players.filter(p=>p.id!==author.id).map(p=>'<div class="result">'+esc(p.name)+': '+(revealVotes[p.id]===revealSet.lie?'Correct guess':'Incorrect guess')+'</div>').join("")+'<button class="btn btn-dark" id="truthNext">Next shuffled set →</button></div>');
  document.getElementById("truthNext").onclick=()=>{s.truthTurn++;twoTruthsRound();};return;
 }
 const voter=s.players.find(p=>p.id===s.voterOrder[s.voterIndex]);
 shell("Spot the lie",'<div class="box"><p class="truth-author-label">STATEMENTS BY '+esc(author.name)+'</p><div class="truth-turn-name">'+esc(voter.name)+'</div><p class="muted">It’s your turn. Choose the statement you think is the lie.</p>'+set.statements.map((v,i)=>'<button class="truth-option" data-truth="'+i+'"><span>'+esc(v)+'</span></button>').join("")+'</div>');
 play.querySelectorAll("[data-truth]").forEach(b=>b.onclick=()=>{if(s.votes[voter.id]!==undefined)return;s.votes[voter.id]=Number(b.dataset.truth);s.voterIndex++;twoTruthsVote(author,set);});
}
function twoTruthsEnd(){
 const s=state;s.phase="truth_done";const ranked=s.players.slice().sort((a,b)=>(b.score||0)-(a.score||0)),best=ranked[0]?.score||0,tied=ranked.filter(p=>(p.score||0)===best);
 shell("Two Truths & One Lie · Results",'<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(tied[0]?.name||"Player")+' wins!')+'</div>'+ranked.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+(p.score||0)+' correct guesses</div>').join("")+'<button class="btn btn-dark" id="truthAgain">Play again ↻</button><button class="btn btn-light" id="truthHome">All games</button></div>');
 document.getElementById("truthAgain").onclick=()=>{s.players.forEach(p=>p.score=0);twoTruthsStart();};
 document.getElementById("truthHome").onclick=()=>show("arcadeHub");
}
function burnAsk(){let s=state;s.phase='burn_question';if(s.turn>=s.order.length){s.order=s.players.map(p=>p.id).sort(()=>Math.random()-.5);s.turn=0;s.round=(s.round||1)+1;}let a=s.players.find(p=>p.id===s.order[s.turn]),t=s.players.find(p=>p.id===s.order[(s.turn+1)%s.order.length]);s.asker=a;s.target=t;shell('🔥 Burning Bridges','<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(a.name)+'</strong></div><div class="burn-player-card target"><small>PASS PHONE TO</small><strong>'+esc(t.name)+'</strong></div></div><p class="muted">First, '+esc(a.name)+' writes a private question for '+esc(t.name)+'.</p><textarea id="question" rows="3" placeholder="Who in this group always…?"></textarea><button class="btn btn-dark" id="sendQuestion">Send question privately →</button></div>');document.getElementById('sendQuestion').onclick=()=>{let q=document.getElementById('question').value.trim();if(!q)return alert('Write a question first.');s.question=q;burnTarget(a,t)}}
function burnTarget(a,t){state.phase='burn_pick';shell('🔥 Your turn to choose','<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(a.name)+'</strong></div><div class="burn-player-card target"><small>YOUR TURN · PHONE WITH</small><strong>'+esc(t.name)+'</strong></div></div><div class="secret" style="font-size:19px">'+esc(state.question)+'</div><p class="muted">Only '+esc(t.name)+' should choose who this question is about.</p>'+options()+'<p class="muted">Heads and Tails both have an equal 50% chance.</p></div>');choose(id=>{state.chosen=id;state.history[id]=(state.history[id]||0)+1;state.heads=Math.random()<.5;burnReveal()})}
function burnReveal(){let s=state;s.phase='burn_reveal';let p=s.players.find(x=>x.id===s.chosen),n=s.history[s.chosen],names='<div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(s.asker?.name||'Player')+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(s.target?.name||'Player')+'</strong></div></div>';shell('🪙 Coin toss', '<div class="box">'+names+coinMarkup(s.heads,true)+'<p class="muted">Only the questioner and target should see this. Pass the phone back.</p></div>');setTimeout(()=>{if(state!==s||s.phase!=='burn_reveal')return;shell(s.heads?'🪙 HEADS!':'🪙 TAILS!', '<div class="box">'+names+coinMarkup(s.heads,false)+'<div class="result">'+(s.heads?esc(p.name)+' was selected.':'The answer stays secret 🤫')+'</div>'+(n>=2?'<div class="result fire-pop">🔥 '+esc(p.name)+' has been picked '+n+' times!</div>':'')+'<p class="muted">Only the questioner and target should see this. Pass the phone back.</p><button class="btn btn-dark" id="next">Next turn →</button></div>');document.getElementById('next').onclick=()=>{s.turn++;burnAsk()}},1250)}
function burnEnd(){let s=state;s.phase='burn_done';recordOfflineEnd('burn_done');shell('Burning Bridges complete','<div class="box">'+Object.entries(s.history).sort((a,b)=>b[1]-a[1]).map(([id,n])=>'<div class="result">'+esc(s.players.find(p=>p.id===id).name)+' · '+n+' picks</div>').join('')+'<button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}
function fruitTurn(){let s=state;s.phase='fruit';if(s.done.length===s.players.length){recordOfflineEnd('fruit_done');shell('Collect Fruits finished','<div class="box"><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;return}let p=s.players[s.turn];if(s.done.includes(p.id)){s.turn=(s.turn+1)%s.players.length;return fruitTurn()}const fruitNames={'🍎':'Apple','🍌':'Banana','🍇':'Grapes','🍊':'Orange','🍓':'Strawberry','🍉':'Watermelon','🥝':'Kiwi','🍍':'Pineapple','🥭':'Mango','🍒':'Cherries','🍐':'Pear','🫐':'Blueberries','🍋':'Lemon','🥥':'Coconut','🍑':'Peach','🍈':'Melon','🌽':'Corn','🥕':'Carrot','🥑':'Avocado','🍅':'Tomato'};shell('🍉 '+esc(p.name)+'’s turn','<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap a chit to reveal its fruit. Tap the revealed chit again to select it for passing.</p><div class="choice fruit-chit-grid">'+p.hand.map((f,i)=>'<button type="button" class="fruit-chit" data-chit="'+i+'"><span class="fruit-chit-cover">🎴<small>Tap to reveal</small></span><span class="fruit-chit-face" hidden><strong>'+f+'</strong><small>'+fruitNames[f]+'</small></span></button>').join('')+'</div><p id="picked" class="muted">Tap any chit to reveal the fruit inside.</p><button class="btn btn-light" id="stop">Stop my attempt</button><button class="btn btn-dark" id="pass" disabled>Pass chit →</button></div>');let ix=null;play.querySelectorAll('[data-chit]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.chit);if(!b.dataset.revealed){b.dataset.revealed='1';b.querySelector('.fruit-chit-cover').hidden=true;b.querySelector('.fruit-chit-face').hidden=false;document.getElementById('picked').textContent='Revealed: '+p.hand[i]+' '+fruitNames[p.hand[i]]+'. Tap it again to select this chit.';return}play.querySelectorAll('[data-chit]').forEach(x=>x.classList.remove('selected'));ix=i;b.classList.add('selected');document.getElementById('picked').textContent='Selected: '+p.hand[ix]+' '+fruitNames[p.hand[ix]];document.getElementById('pass').disabled=false});document.getElementById('pass').onclick=()=>{if(ix===null)return;let ni=(s.players.indexOf(p)+1)%s.players.length;while(s.done.includes(s.players[ni].id))ni=(ni+1)%s.players.length;let next=s.players[ni];next.hand.push(p.hand.splice(ix,1)[0]);s.turn=ni;fruitTurn()};document.getElementById('stop').onclick=()=>{s.done.push(p.id);let counts={};p.hand.forEach(f=>counts[f]=(counts[f]||0)+1);fruitReveal(p,Object.values(counts).some(n=>n>=(s.fruitSetSize||s.players.length)))}}
function fruitReveal(p,win){state.phase='fruit_reveal';if(win)recordOfflineEnd('fruit_done',[p.id]);shell(win?'🏆 Full set!':'Attempt stopped','<div class="box"><div class="result">'+(win?esc(p.name)+' wins!':'No full set for '+esc(p.name)+'.')+'</div><p class="muted">Their complete collection is now public.</p><div class="secret">'+p.hand.join(' ')+'</div><button class="btn btn-dark" id="next">'+(win?'Finish game':'Next player →')+'</button></div>');document.getElementById('next').onclick=()=>{if(win){shell('Collect Fruits winner','<div class="box"><div class="result">'+esc(p.name)+' wins 🍉</div><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}else{state.turn=(state.players.indexOf(p)+1)%state.players.length;fruitTurn()}}}
function impCard(){let s=state;s.phase='imposter_cards';if(s.turn>=s.players.length){s.turn=0;s.describeOrder=s.players.map(p=>p.id).sort(()=>Math.random()-.5);return impDescribe()}let p=s.players[s.turn];const secret=esc(p.id===s.imposter?s.imposterWord:s.word);shell('🔒 Private card '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap the card to reveal your secret privately.</p><button type="button" class="private-flip-card" id="flipPrivate"><span class="private-card-back">🎴<small>TAP TO REVEAL</small></span><span class="private-card-secret" hidden>'+secret+'</span></button><button class="btn btn-dark" id="ready" disabled>Hide card & pass phone</button></div>');const card=document.getElementById('flipPrivate'),ready=document.getElementById('ready');card.onclick=()=>{card.classList.add('is-revealed');card.querySelector('.private-card-back').hidden=true;card.querySelector('.private-card-secret').hidden=false;ready.disabled=false};ready.onclick=()=>{s.turn++;impCard()}}
function impDescribe(){let s=state;s.phase='imposter_describe';if(s.turn>=s.describeOrder.length){shell('Description round complete','<div class="box"><p>Vote now or have one more round?</p><button class="btn btn-dark" id="vote">Vote now</button><button class="btn btn-light" id="more">One more round</button></div>');document.getElementById('vote').onclick=()=>{s.turn=0;s.votes={};impVote()};document.getElementById('more').onclick=()=>{s.round++;s.turn=0;s.describeOrder=s.players.map(p=>p.id).sort(()=>Math.random()-.5);impDescribe()};return}let p=s.players.find(x=>x.id===s.describeOrder[s.turn]);shell('Round '+s.round+' · '+esc(p.name),'<div class="box"><div class="burn-player-card target"><small>DEFINE THE WORD NOW</small><strong>'+esc(p.name)+'</strong></div><p class="muted">Pass phone to '+esc(p.name)+'. Describe your secret aloud without saying the word.</p><button class="btn btn-dark" id="done">Description done →</button></div>');document.getElementById('done').onclick=()=>{s.turn++;impDescribe()}}
function impVote(){let s=state;s.phase='imposter_vote';if(s.turn>=s.players.length){let max=Math.max(...Object.values(s.votes)),ids=Object.keys(s.votes).filter(id=>s.votes[id]===max);if(ids.length>1){shell('Vote tied','<div class="box"><p>No one is eliminated. Vote again.</p><button class="btn btn-dark" id="revote">Revote</button></div>');document.getElementById('revote').onclick=()=>{s.votes={};s.turn=0;impVote()};return}let out=ids[0],caught=out===s.imposter;s.phase='imposter_done';recordOfflineEnd('imposter_done',caught?s.players.filter(p=>p.id!==s.imposter).map(p=>p.id):[s.imposter]);shell('Imposter revealed','<div class="box"><div class="result">'+esc(s.players.find(p=>p.id===out).name)+' was eliminated.</div><div class="secret">'+(caught?'🎉 Other players win!':'🕵️ Imposter wins!')+'</div><p>Group word: '+esc(s.word)+'</p><p>Imposter word: '+esc(s.imposterWord)+'</p><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;return}let p=s.players[s.turn];shell('Vote '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Vote for who you think is the Imposter.</p>'+options(p.id)+'</div>');choose(id=>{s.votes[id]=(s.votes[id]||0)+1;s.turn++;impVote()})}
function mafiaCard(){let s=state;s.phase='mafia_cards';if(s.turn>=s.players.length){s.turn=0;return killerTurn()}let p=s.players[s.turn];const role=p.role==='Killer'?'🔴 KILLER':p.role==='Doctor'?'🩺 DOCTOR':p.role==='Detective'?'🕵️ DETECTIVE':'👤 CIVILIAN';shell('🔒 Role card '+(s.turn+1)+'/'+s.players.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Tap the card to reveal your role privately.</p><button type="button" class="private-flip-card" id="flipPrivate"><span class="private-card-back">🎴<small>TAP TO REVEAL</small></span><span class="private-card-secret" hidden>'+role+'</span></button><button class="btn btn-dark" id="ready" disabled>Hide role & pass phone</button></div>');const card=document.getElementById('flipPrivate'),ready=document.getElementById('ready');card.onclick=()=>{card.classList.add('is-revealed');card.querySelector('.private-card-back').hidden=true;card.querySelector('.private-card-secret').hidden=false;ready.disabled=false};ready.onclick=()=>{s.turn++;mafiaCard()}}
function killerTurn(){let s=state;s.phase='mafia_kill';let ks=s.players.filter(p=>p.active&&p.role==='Killer');if(!ks.length)return mafiaEnd('Civilians');s.kVotes={};s.turn=0;killerPick()}
function killerPick(){let s=state,ks=s.players.filter(p=>p.active&&p.role==='Killer');if(s.turn>=ks.length){const votes=Object.entries(s.kVotes),high=Math.max(0,...votes.map(x=>x[1])),top=votes.filter(x=>x[1]===high);s.target=top[Math.floor(Math.random()*top.length)]?.[0]||null;return doctorTurn()}let p=ks[s.turn];shell('🌙 Killer action '+(s.turn+1)+'/'+ks.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Killers select one target together.</p>'+options(p.id)+'</div>');choose(id=>{s.kVotes[id]=(s.kVotes[id]||0)+1;s.turn++;killerPick()})}
function doctorTurn(){let s=state;s.phase='mafia_doctor';let d=s.players.find(p=>p.active&&p.role==='Doctor');if(!d){s.saved=null;return detectiveTurn()}shell('🩺 Doctor’s turn','<div class="box"><p class="muted">Pass phone to '+esc(d.name)+'. Choose anyone to save, including yourself.</p>'+options()+'</div>');choose(id=>{s.saved=id;detectiveTurn()})}
function detectiveTurn(){let s=state;s.phase='mafia_detective';let d=s.players.find(p=>p.active&&p.role==='Detective');if(!d){s.guess=null;return mafiaReveal()}shell('🕵️ Detective’s turn','<div class="box"><p class="muted">Pass phone to '+esc(d.name)+'. Guess one person you suspect is a Killer.</p>'+options(d.id)+'</div>');choose(id=>{s.guess=id;mafiaReveal()})}
function mafiaReveal(){let s=state;s.phase='mafia_discussion';let v=s.players.find(p=>p.id===s.target),saved=s.target&&s.saved===s.target;if(v&&!saved){v.active=false;s.killed.push(v.id)}let correct=!!(s.guess&&s.players.find(p=>p.id===s.guess)?.role==='Killer');let lines=[v?(saved?'The targeted player was saved.':v.name+' was eliminated.'):'No target selected.','Doctor '+(saved?'saved the correct person':'saved the wrong person')+'.','Detective '+(correct?'guessed correctly':'guessed incorrectly')+'.'];let alive=s.players.filter(p=>p.active),killerCount=alive.filter(p=>p.role==='Killer').length,civilianCount=alive.length-killerCount;if(killerCount===0||killerCount>=civilianCount){mafiaEnd(killerCount===0?'Civilians':'Killers',lines);return}shell('Round '+s.round+' results','<div class="box">'+lines.map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<p class="muted">Roles remain secret. Discuss face-to-face for 180 seconds.</p><div class="secret" id="timer">03:00</div><button class="btn btn-dark" id="talk">End discussion & vote</button></div>');let t=180;clearInterval(s.timer);s.timer=setInterval(()=>{t--;if(document.getElementById('timer'))document.getElementById('timer').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');if(t<=0){clearInterval(s.timer);mafiaVote()}},1000);document.getElementById('talk').onclick=()=>{clearInterval(s.timer);mafiaVote()}}
function mafiaVote(){state.votes={};state.turn=0;mafiaVoter()}
function mafiaVoter(){let s=state;s.phase='mafia_vote';let alive=s.players.filter(p=>p.active);if(s.turn>=alive.length){let max=Math.max(0,...Object.values(s.votes)),ids=Object.keys(s.votes).filter(id=>s.votes[id]===max);if(ids.length>1){shell('Voting tie · tied players safe','<div class="box"><p>No one is eliminated.</p><button class="btn btn-dark" id="next">Next round</button></div>');document.getElementById('next').onclick=mafiaCheck;return}let p=s.players.find(x=>x.id===ids[0]);if(p)p.active=false;s.phase='mafia_vote_result';shell('Voting result','<div class="box"><div class="result">'+esc(p?.name||'Player')+' was voted out. Role stays secret.</div><button class="btn btn-dark" id="next">Continue →</button></div>');document.getElementById('next').onclick=mafiaCheck;return}let p=alive[s.turn];shell('Vote '+(s.turn+1)+'/'+alive.length,'<div class="box"><p class="muted">Pass phone to '+esc(p.name)+'. Vote for one player. You cannot vote yourself.</p>'+options(p.id)+'</div>');choose(id=>{s.votes[id]=(s.votes[id]||0)+1;s.turn++;mafiaVoter()})}
function mafiaCheck(){let s=state,k=s.players.filter(p=>p.active&&p.role==='Killer').length,o=s.players.filter(p=>p.active).length-k;if(k===0)return mafiaEnd('Civilians');if(k>=o)return mafiaEnd('Killers');s.round++;killerTurn()}
function mafiaEnd(w,roundResults=[]){let s=state;s.phase='mafia_done';recordOfflineEnd('mafia_done',s.players.filter(p=>w==='Killers'?p.role==='Killer':p.role!=='Killer').map(p=>p.id));clearInterval(s.timer);shell('🏆 '+w+' win!','<div class="box">'+roundResults.map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<div class="secret">'+w+' have won the game.</div><h2>All roles revealed</h2>'+s.players.map(p=>'<div class="result">'+esc(p.name)+' · '+p.role+(p.active?'':' · eliminated')+'</div>').join('')+'<button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup}


function openOfflineManage(){
 if(online||!state)return;
 const s=state,active=s.players;
 const overlay=document.createElement('div');overlay.id='offlineManageOverlay';overlay.style.cssText='position:fixed;inset:0;background:#17130fcc;z-index:9999;display:grid;place-items:center;padding:16px';
 const panel=document.createElement('div');panel.style.cssText='background:#fffaf1;border-radius:18px;padding:20px;width:min(100%,520px);max-height:85vh;overflow:auto;color:#28231d';
 overlay.append(panel);document.body.append(overlay);
 function close(){overlay.remove()}
 function render(){
  panel.innerHTML='<h2>Player controls</h2><p class="muted">Host: '+esc(s.players.find(p=>p.id===s.hostId)?.name||"No host")+'. Pass the phone to the host for an immediate kick. Anyone can start a majority vote.</p>'+s.players.map(p=>'<div class="arcade-player"><b>'+esc(p.name)+'</b> '+(p.id===s.hostId?'👑':'')+(p.id!==s.hostId?' <button data-kick-off="'+p.id+'">Kick</button>':'')+' <button data-vote-off="'+p.id+'">Vote out</button></div>').join('')+'<button class="btn btn-light" id="closeManage">Close</button>';
  panel.querySelector('#closeManage').onclick=close;
  panel.querySelectorAll('[data-kick-off]').forEach(b=>b.onclick=()=>{if(!confirm('Host: kick '+(s.players.find(p=>p.id===b.dataset.kickOff)?.name||'this player')+'?'))return;removeOfflinePlayer(b.dataset.kickOff);close();});
  panel.querySelectorAll('[data-vote-off]').forEach(b=>b.onclick=()=>offlineVote(b.dataset.voteOff));
 }
 function offlineVote(targetId){
  const target=s.players.find(p=>p.id===targetId);if(!target)return;
  const voters=s.players.filter(p=>p.id!==targetId);let yes=0,index=0;
  function ask(){
   if(index>=voters.length){const threshold=Math.floor(s.players.length/2)+1;if(yes>=threshold){removeOfflinePlayer(targetId);close();alert(target.name+' was removed by majority vote.')}else{close();alert('Majority not reached. '+target.name+' stays in the game.')}return}
   const voter=voters[index];panel.innerHTML='<h2>Vote to remove '+esc(target.name)+'?</h2><p class="muted">Pass the phone to '+esc(voter.name)+'. Their vote is private.</p><div class="arcade-actions"><button class="btn btn-dark" id="yesVote">Vote out</button><button class="btn btn-light" id="noVote">Keep player</button></div><button class="btn btn-light" id="cancelVote">Cancel vote</button>';
   panel.querySelector('#yesVote').onclick=()=>{yes++;index++;ask()};
   panel.querySelector('#noVote').onclick=()=>{index++;ask()};
   panel.querySelector('#cancelVote').onclick=render;
  }
  ask();
 }
 render();
}
function removeOfflinePlayer(id){
 const s=state,idx=s.players.findIndex(p=>p.id===id);if(idx<0)return;
 const removed=s.players[idx];
 if(s.id==='collect_fruits'&&removed.hand?.length&&s.players.length>1){const receiver=s.players[(idx+1)%s.players.length];if(receiver.id!==removed.id)receiver.hand=[...(receiver.hand||[]),...removed.hand];}
 s.players=s.players.filter(p=>p.id!==id);
 if(s.order){const oldOrder=[...s.order],oldTurn=s.turn;s.order=s.order.filter(x=>x!==id);if(oldOrder.indexOf(id)<oldTurn)s.turn=Math.max(0,s.turn-1);s.turn=Math.min(s.turn,Math.max(0,s.order.length-1));}else if(idx<s.turn){s.turn=Math.max(0,s.turn-1);}s.turn=Math.min(s.turn,Math.max(0,s.players.length-1));
 if(s.hostId===id&&s.players.length)s.hostId=s.players[Math.floor(Math.random()*s.players.length)].id;
 if(s.done)s.done=s.done.filter(x=>x!==id);
 if(s.voteBallots)delete s.voteBallots[id];if(s.votes){delete s.votes[id];for(const voter of Object.keys(s.votes))if(s.votes[voter]===id)delete s.votes[voter];}
 if(s.id==='imposter'&&s.imposter===id){s.imposterRemoved=true;}
 if(s.id==='mafia'&&s.phase!=='mafia_done'){const k=s.players.filter(p=>p.role==='Killer').length,others=s.players.length-k;if(k===0)return mafiaEnd('Civilians');if(k>=others)return mafiaEnd('Killers');}
 if(s.players.length===0){show('arcadeHub');return;}
 if(s.phase==='burn_question')burnAsk();
 else if(s.phase==='burn_pick'){if(s.asker?.id===id||s.target?.id===id){s.turn++;burnAsk()}else burnTarget(s.asker,s.target);}
 else if(s.phase==='fruit')fruitTurn();
 else if(s.phase==='imposter_cards')impCard();
 else if(s.phase==='imposter_describe')impDescribe();
 else if(s.phase==='imposter_vote')impVote();
 else if(s.phase==='mafia_cards')mafiaCard();
 else if(s.phase==='mafia_kill')killerTurn();
 else if(s.phase==='mafia_doctor')doctorTurn();
 else if(s.phase==='mafia_detective')detectiveTurn();
 else if(s.phase==='mafia_vote')mafiaVoter();
 else if(s.phase==='imposter_done'||s.phase==='mafia_done'){}
 if(s.imposterRemoved&&s.id==='imposter'){shell('Imposter removed','<div class="box"><div class="result">The Imposter left the game. The other players win.</div><button class="btn btn-dark" id="again">Play again</button></div>');document.getElementById('again').onclick=setup;}
}

/* Online multiplayer for the four new games. Secrets are issued by the Edge Function and only returned to each player's session. */
const API_URL="https://antqqabimhgepykkkmwl.supabase.co/functions/v1/multiplayer-game-api";
const API_KEY="sb_publishable_w6n4kCXq8cJoyd-8PE0HoQ_YBPYoI_7";
let online=null,pollHandle=null,renderingOnline=false,autoEndedRound=null,refreshInFlight=false,lastRenderedSnapshot="";
function saveOnlineSession(){try{if(online)sessionStorage.setItem('friendArcadeSession',JSON.stringify({roomId:online.roomId,token:online.token,playerId:online.playerId,isHost:online.isHost,code:online.code,gameType:online.gameType}));}catch{}}
function clearOnlineSession(){try{sessionStorage.removeItem('friendArcadeSession')}catch{}}
async function api(action,extra={}) {
 const body={action,...extra};
 if(online&&action!=="create_room"&&action!=="join_room"){body.roomId=online.roomId;body.token=online.token;}
 const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json","apikey":API_KEY},body:JSON.stringify(body)});
 const data=await res.json();if(!res.ok||data.error)throw new Error(data.error||"Online request failed.");return data;
}
['onlineCreate','offlineCreate'].forEach(id=>document.getElementById(id)?.addEventListener('click',()=>{hub.classList.remove('active');play.classList.remove('active')}));
const homeLink=document.querySelector('.topbar .brand');
homeLink?.addEventListener('click',async event=>{
 event.preventDefault();
 if(online){
  try{await api('leave_room')}catch{}
  if(pollHandle)clearInterval(pollHandle);
  pollHandle=null;online=null;clearOnlineSession();lastRenderedSnapshot='';
 }
 show('arcadeHub');
});
async function onlineEntry(id,kind,name,code=""){
 if(!name||!name.trim())return alert("Enter your player name first.");
 try{
  let data;
  if(kind==="create")data=await api("create_room",{name:name.trim(),gameType:id});
  else if(kind==="join"){if(!code.trim())return alert("Enter the 6-character room code.");data=await api("join_room",{name:name.trim(),code:code.trim().toUpperCase()});}
  else return;
  online={roomId:data.roomId,token:data.token,playerId:data.playerId,isHost:data.isHost,code:data.code,gameType:id,privateState:data.privateState||{},snapshot:null};lastRenderedSnapshot="";
  state={id,title:games.find(x=>x[0]===id)[2],min:games.find(x=>x[0]===id)[3],max:games.find(x=>x[0]===id)[4]};
  show('arcadePlay');saveOnlineSession();
  if(pollHandle)clearInterval(pollHandle);await refreshOnline();if(online)pollHandle=setInterval(refreshOnline,1300);
 }catch(e){alert(e.message);}
}
function launchLegacyGuess(mode,name,code){
 window.__friendDeckEntry={name:name||"",code:code||""};
 show("homeScreen");
 const id=mode==="create"?"onlineCreate":mode==="join"?"onlineJoin":"offlineCreate";
 const button=document.getElementById(id);
 if(!button){alert("That game option is not ready yet. Refresh the page and try again.");return;}
 button.click();
}
function openGameMode(id){
 const g=games.find(x=>x[0]===id);if(!g)return;
 state={id,title:g[2],min:g[3],max:g[4],players:[],history:{},turn:0,round:1};
 show("arcadePlay");
 play.innerHTML='<button type="button" class="back-link" id="modeBack">← All games</button><div class="arcHead"><div class="eyebrow">CHOOSE YOUR MODE</div><h1>'+(id==="guess_the_facts"?"Guess the Facts":esc(g[2]))+'</h1><p>Enter your name, then choose how to play.</p></div><div class="mode-wrap"><div class="mode-card"><h2>🎮 Let’s get the group together</h2><div class="mode-actions"><label for="modePlayerName">Your name</label><input id="modePlayerName" maxlength="22" placeholder="Enter your name…" autocomplete="name"><button type="button" class="btn btn-dark" id="modeCreate">＋ Create Room</button><div class="mode-divider">OR JOIN FRIENDS</div><div class="join-row"><input id="modeCode" maxlength="6" placeholder="6-character room code" autocapitalize="characters"><button type="button" class="btn btn-light" id="modeJoin">Join Room ↗</button></div><div class="mode-divider">OR</div><button type="button" class="btn mode-offline" id="modeOffline">📱 Play Offline</button></div></div></div>';
 document.getElementById("modeBack").onclick=()=>show("arcadeHub");
 const identity=()=>{const username=document.getElementById("modePlayerName")?.value.trim()||"";if(username.length<2||username.length>22){alert("Enter a name between 2 and 22 characters.");return null;}return {username};};
 if(['two_truths','scrabble'].includes(id)){
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  document.getElementById("modeOffline").onclick=()=>startSetup(id);
  return;
 }
 if(['trivia_battle','spyfall'].includes(id)){
  document.querySelector("#arcadePlay .mode-offline")?.remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  return;
 }
 if(id==='truth_dare'){
  document.querySelector("#arcadePlay .mode-create")?.remove();
  document.getElementById("modeCreate").remove();
  document.querySelector("#arcadePlay .mode-divider")?.remove();
  document.getElementById("modeJoin").remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  const note=document.createElement("p");note.className="muted";note.textContent="Online room play is being prepared; the offline game is ready now.";document.querySelector("#arcadePlay .mode-actions")?.insertBefore(note,document.getElementById("modeOffline"));
  document.getElementById("modeOffline").onclick=()=>startSetup(id);
  return;
 }
 if(id==='draw_guess'){
  document.getElementById("modeCreate").onclick=()=>{const p=identity();if(p)onlineEntry(id,"create",p.username);};
  document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");onlineEntry(id,"join",p.username,code);};
  document.querySelector("#arcadePlay .mode-offline")?.remove();
  document.querySelector("#arcadePlay .mode-divider:last-of-type")?.remove();
  return;
 }
 document.getElementById("modeCreate").onclick=()=>{const p=identity();if(!p)return;if(id==="guess_the_facts")launchLegacyGuess("create",p.username,"");else onlineEntry(id,"create",p.username);};
 document.getElementById("modeJoin").onclick=()=>{const p=identity();if(!p)return;const code=document.getElementById("modeCode").value.trim();if(!code)return alert("Enter the room code.");if(id==="guess_the_facts")launchLegacyGuess("join",p.username,code);else onlineEntry(id,"join",p.username,code);};
 document.getElementById("modeOffline").onclick=()=>{if(id==="guess_the_facts"){const p=identity();if(p)launchLegacyGuess("offline",p.username,"");}else startSetup(id);};
}

function updateOnlineClock(snap){
 const pub=snap?.publicState||{};
 if(snap?.phase==="draw_playing"){
  const left=Math.max(0,90-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  const el=document.getElementById("drawTimer");if(el)el.textContent=left+"s";
 }else if(snap?.phase==="mafia_discussion"){
  const left=Math.max(0,Math.ceil(((pub.discussionEndsAt||Date.now())-Date.now())/1000));
  const el=document.querySelector("#arcadePlay h2");if(el&&el.textContent.startsWith("💬 Discussion"))el.textContent="💬 Discussion · "+String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
 }else if(snap?.phase==="trivia_question"){
  const left=Math.max(0,30-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  const el=document.getElementById("triviaTimer");if(el)el.textContent=left+"s";
  const key=String(snap.roomId||snap.code)+":"+pub.questionIndex+":"+pub.startedAt;
  if(left<=0&&snap.isHost&&triviaTimeoutKey!==key){triviaTimeoutKey=key;sendOnline("trivia_timeout");}
 }
}
async function refreshOnline(){
 if(!online||renderingOnline||refreshInFlight)return;
 refreshInFlight=true;
 try{
  const snap=await api("snapshot");
  const signature=JSON.stringify({phase:snap.phase,publicState:snap.publicState,privateState:snap.privateState,players:snap.players,chat:snap.chat,isHost:snap.isHost,hostPlayerId:snap.hostPlayerId,playerId:snap.playerId,code:snap.code});
  online.snapshot=snap;online.privateState=snap.privateState||{};online.isHost=snap.isHost;
  if(!window.__fdDrawing){
   if(signature!==lastRenderedSnapshot){lastRenderedSnapshot=signature;renderOnline();}
   else updateOnlineClock(snap);
  }
 }catch(e){
  if(String(e.message).includes("session")||String(e.message).includes("active")){
   clearInterval(pollHandle);pollHandle=null;online=null;lastRenderedSnapshot="";clearOnlineSession();alert("You are no longer in this room.");show("arcadeHub");
  }else console.warn("Friend Deck room refresh failed:",e);
 }finally{refreshInFlight=false;}
}
function onlineModeration(snap){
 const me=snap.playerId,host=snap.isHost;
 return '<div class="box"><h3>Room controls</h3><div class="room-code-share"><small>ROOM CODE · SHARE WITH FRIENDS</small><strong>'+esc(snap.code)+'</strong><button type="button" data-copy-room-code="'+esc(snap.code)+'">Copy room code</button></div><p class="muted">Host: '+esc(snap.players.find(p=>p.id===snap.hostPlayerId)?.display_name||snap.players.find(p=>p.id===snap.hostPlayerId)?.name||"Player")+'</p><div class="players">'+snap.players.map(p=>'<div>'+esc(p.display_name||p.name)+' '+(p.id===snap.hostPlayerId?'👑':'')+(host&&p.id!==me?' <button data-kick="'+p.id+'">Kick</button>':'')+(p.id!==me?' <button data-voteout="'+p.id+'">Vote out</button>':'')+'</div>').join('')+'</div><button class="btn btn-light" id="leaveOnline">Leave room</button></div>';
}
function bindModeration(){
 play.querySelectorAll('[data-copy-room-code]').forEach(b=>b.onclick=async()=>{const code=b.dataset.copyRoomCode;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(code)}else{const field=document.createElement('textarea');field.value=code;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('Copy unavailable')}b.textContent='Copied!';}catch{alert('Room code: '+code)}});
 play.querySelectorAll('[data-kick]').forEach(b=>b.onclick=async()=>{if(!confirm("Kick this player?"))return;try{await api("kick",{targetPlayerId:b.dataset.kick});await refreshOnline()}catch(e){alert(e.message)}});
 play.querySelectorAll('[data-voteout]').forEach(b=>b.onclick=async()=>{try{const r=await api("vote_out",{targetPlayerId:b.dataset.voteout});alert(r.removed?"Player removed by majority vote.":"Vote recorded. Majority is required.");await refreshOnline()}catch(e){alert(e.message)}});
 const leave=document.getElementById("leaveOnline");if(leave)leave.onclick=async()=>{try{await api("leave_room");}catch{}clearInterval(pollHandle);pollHandle=null;online=null;lastRenderedSnapshot="";clearOnlineSession();show("arcadeHub");};
}
async function sendOnline(type,payload={}){try{await api("submit_action",{type,payload});await refreshOnline()}catch(e){alert(e.message)}}
function onlineChoice(players,cb,exclude){return '<div class="choice">'+players.filter(p=>p.active!==false&&p.id!==exclude).map(p=>'<button data-online-choice="'+p.id+'">'+esc(p.name||p.display_name)+'</button>').join('')+'</div>'}
function bindOnlineChoices(cb){play.querySelectorAll('[data-online-choice]').forEach(b=>b.onclick=()=>cb(b.dataset.onlineChoice))}
function renderOnline(){
 if(!online||!online.snapshot)return;
 if(online.snapshot.phase==='lobby')autoEndedRound=null;
 renderingOnline=true;
 const s=online.snapshot,pub=s.publicState||{},priv=s.privateState||{},me=s.playerId,players=pub.players||s.players.map(p=>({id:p.id,name:p.display_name,active:true})),mine=players.find(p=>p.id===me);
 recordOnlineEnd(s,pub,priv,me);
 let body="",title=state.title;
 if(s.phase==="lobby"){
  body='<div class="box"><h2>Room lobby</h2><p class="muted">'+players.length+' / '+state.max+' players · '+state.min+' minimum. Share the code above with friends.</p><div class="players">'+players.map(p=>'<div>'+esc(p.name||p.display_name)+(p.id===s.hostPlayerId?' 👑 Host':'')+'</div>').join('')+'</div>'+(s.isHost?(state.id==="mafia"?'<label class="muted">Number of Killers</label><select id="onlineKillers">'+Array.from({length:maxKillers(players.length)},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join('')+'</select>':'')+'<button class="btn btn-dark" id="onlineStart" '+(players.length<state.min?'disabled':'')+'>Start game →</button>':'<p class="muted">Waiting for the host to start…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);const st=document.getElementById("onlineStart");if(st)st.onclick=async()=>{try{await api("start_game",{killerCount:Number(document.getElementById("onlineKillers")?.value||0)});await refreshOnline()}catch(e){alert(e.message)}};
 
 }else if(s.phase==="truth_write"){
  const readyIds=Array.isArray(pub.truthReadyIds)?pub.truthReadyIds:[],isReady=readyIds.includes(me);
  if(!isReady){
   if(!Number.isInteger(state.truthLieSlot))state.truthLieSlot=Math.floor(Math.random()*3);
   const lie=state.truthLieSlot,fields=[0,1,2].map(i=>'<div class="truth-write-row '+(i===lie?'truth-write-lie':'truth-write-true')+'"><label>'+(i===lie?'WRITE THE LIE HERE':'WRITE A TRUE STATEMENT')+'</label><input class="truth-input" maxlength="120" placeholder="'+(i===lie?'Your made-up statement…':'Something true about you…')+'"></div>').join("");
   body='<div class="box"><div class="truth-turn-name">'+esc(mine?.name||"Your turn")+'</div><p class="muted">Everyone can write at the same time. Add two truths and one lie, then tap Ready.</p>'+fields+'<button class="btn btn-dark" id="truthSubmitOnline">I’m Ready ✓</button></div>';
  }else body='<div class="box"><div class="truth-turn-name">You’re ready ✓</div><p class="muted">Your statements are saved. Waiting for the others to finish…</p></div>';
  body+='<div class="box"><h3>Ready players · '+readyIds.length+' / '+players.length+'</h3><div class="players">'+players.map(p=>'<div>'+esc(p.name||p.display_name)+' '+(readyIds.includes(p.id)?'✓ Ready':'Writing…')+'</div>').join('')+'</div>'+(s.isHost?'<button class="btn btn-dark" id="truthStartHost" '+(readyIds.length<1?'disabled':'')+'>Start game now →</button>':'<p class="muted">Game starts automatically when everyone is ready.</p>')+'</div>';
  shell(title,body);document.getElementById("truthSubmitOnline")?.addEventListener("click",()=>{const statements=[...play.querySelectorAll(".truth-input")].map(x=>x.value.trim());if(statements.some(x=>!x))return alert("Fill all three statements.");sendOnline("truth_submit",{statements,lieIndex:state.truthLieSlot});state.truthLieSlot=null;});document.getElementById("truthStartHost")?.addEventListener("click",()=>sendOnline("truth_start"));
 }else if(s.phase==="truth_vote"){
  const voterId=pub.voterOrder?.[Number(pub.voterIndex||0)],voter=players.find(p=>p.id===voterId),author=players.find(p=>p.id===pub.currentTruthAuthor);
  body='<div class="box"><p class="truth-author-label">STATEMENTS BY '+esc(author?.name||"Player")+'</p><div class="truth-turn-name">'+esc(voter?.name||"Player")+'</div>'+(voterId===me?'<p class="muted">Choose the statement you think is the lie.</p>'+(pub.currentStatements||[]).map((v,i)=>'<button class="truth-option" data-truth-online="'+i+'"><span>'+esc(v)+'</span></button>').join(""):'<p class="muted">Waiting for '+esc(voter?.name||"the next player")+' to vote…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll("[data-truth-online]").forEach(b=>b.onclick=()=>sendOnline("truth_vote",{index:Number(b.dataset.truthOnline)}));
 }else if(s.phase==="truth_reveal"){
  const r=pub.revealed||{};
  body='<div class="box"><div class="eyebrow">THE STATEMENTS BELONG TO</div><div class="truth-turn-name">'+esc(players.find(p=>p.id===r.authorId)?.name||"Player")+'</div>'+(r.statements||[]).map((v,i)=>'<div class="result truth-reveal '+(i===r.lieIndex?'truth-is-lie':'truth-is-true')+'"><b>'+(i===r.lieIndex?'LIE':'TRUTH')+'</b><span>'+esc(v)+'</span></div>').join("")+(r.votes||[]).map(v=>'<div class="result">'+esc(players.find(p=>p.id===v.id)?.name||"Player")+': '+(v.correct?'Correct guess':'Incorrect guess')+'</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="truthNextOnline">Next shuffled set →</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("truthNextOnline")?.addEventListener("click",()=>sendOnline("truth_next"));
 }else if(s.phase==="truth_done"){
  const scores=(pub.players||[]).slice().sort((a,b)=>(b.score||0)-(a.score||0)),top=scores[0]?.score||0;
  body='<div class="box"><div class="secret">'+(scores.filter(p=>(p.score||0)===top).length>1?'It’s a tie!':'🏆 '+esc(scores[0]?.name||"Winner")+' wins!')+'</div>'+scores.map((p,i)=>'<div class="result">'+(i+1)+'. '+esc(p.name)+' · '+(p.score||0)+' correct guesses</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="scrabble_play"){
  const turnId=pub.order?.[Number(pub.turnIndex||0)],turnPlayer=players.find(p=>p.id===turnId),rack=priv.rack||[],myTurn=turnId===me,board=pub.board||Array.from({length:15},()=>Array(15).fill(null));
  state.onlineMove=state.onlineMove||[];
  const squares=board.map((row,r)=>row.map((cell,c)=>{const pending=state.onlineMove.find(t=>t.r===r&&t.c===c),placed=cell||pending,prem=premiumAt(r,c),center=r===7&&c===7,label=placed?esc(placed.letter)+(placed.blank?"·":""):center?"★":prem;return '<button type="button" class="sc-square '+(placed?'occupied':center?'center-star':prem.toLowerCase())+'" data-online-cell="'+r+','+c+'" '+(!myTurn||placed?'disabled':'')+' >'+label+'</button>';}).join("")).join("");
  const rackHtml=rack.map((l,i)=>'<button class="sc-tile '+(state.onlineSelected===i?'selected':'')+'" data-online-rack="'+i+'" '+(!myTurn||state.onlineMove.some(t=>t.rackIndex===i)?'disabled':'')+'>'+(l==="?"?"★":l)+'<small>'+(scrabbleValues[l]||0)+'</small></button>').join("");
  body='<div class="box sc-game"><div class="sc-scorebar">'+(pub.scores||[]).map(x=>'<span><b>'+esc(players.find(p=>p.id===x.id)?.name||"Player")+'</b> '+x.score+'</span>').join("")+'</div><p class="muted">Turn: '+esc(turnPlayer?.name||"Player")+' · Tile bag: '+Number(pub.bagCount||0)+'</p><div class="sc-board">'+squares+'</div><p><b>Your rack</b></p><div class="sc-rack">'+(myTurn?rackHtml:'<span class="muted">Waiting for '+esc(turnPlayer?.name||"player")+'…</span>')+'</div>'+(myTurn?'<p class="muted">Select a tile, then an empty square.</p><p class="muted">Pending: '+state.onlineMove.map(t=>esc(t.letter)).join(" · ")+'</p><div class="sc-actions"><button class="btn btn-light" id="scOnlineUndo">Undo last tile</button><button class="btn btn-light" id="scOnlineExchange" '+(state.onlineSelected==null||!pub.bagCount?'disabled':'')+'>Exchange selected tile</button><button class="btn btn-light" id="scOnlinePass">Pass turn</button><button class="btn btn-dark" id="scOnlineSubmit" '+(!state.onlineMove.length?'disabled':'')+'>Play word →</button></div>':'')+'</div>'+onlineModeration(s);
  shell(title,body);
  play.querySelectorAll('[data-online-rack]').forEach(b=>b.onclick=()=>{state.onlineSelected=Number(b.dataset.onlineRack);renderOnline();});
  play.querySelectorAll('[data-online-cell]').forEach(b=>b.onclick=()=>{if(state.onlineSelected==null)return alert("Select a tile first.");const [r,c]=b.dataset.onlineCell.split(",").map(Number);let letter=rack[state.onlineSelected],blank=letter==="?";if(blank){letter=(prompt("Blank tile: choose A–Z")||"").trim().toUpperCase();if(!/^[A-Z]$/.test(letter))return;}state.onlineMove.push({r,c,letter,rackIndex:state.onlineSelected,blank});state.onlineSelected=null;renderOnline();});
  document.getElementById("scOnlineUndo")?.addEventListener("click",()=>{const t=state.onlineMove.pop();if(t)state.onlineSelected=t.rackIndex;renderOnline();});
  document.getElementById("scOnlineExchange")?.addEventListener("click",()=>sendOnline("scrabble_exchange",{rackIndex:state.onlineSelected}));
  document.getElementById("scOnlinePass")?.addEventListener("click",()=>{state.onlineMove=[];sendOnline("scrabble_pass")});
  document.getElementById("scOnlineSubmit")?.addEventListener("click",()=>{const rows=new Set(state.onlineMove.map(t=>t.r)),cols=new Set(state.onlineMove.map(t=>t.c));if(rows.size>1&&cols.size>1)return alert("Place tiles in one straight line.");const horizontal=rows.size===1,dr=horizontal?0:1,dc=horizontal?1:0,sorted=[...state.onlineMove].sort((a,b)=>horizontal?a.c-b.c:a.r-b.r);let y=sorted[0].r,x=sorted[0].c;while(y-dr>=0&&x-dc>=0&&board[y-dr]?.[x-dc]){y-=dr;x-=dc;}const temp=board.map(row=>row.slice());state.onlineMove.forEach(t=>temp[t.r][t.c]={letter:t.letter,blank:t.blank});let sy=y,sx=x;while(sy-dr>=0&&sx-dc>=0&&temp[sy-dr]?.[sx-dc]){sy-=dr;sx-=dc;}let word="",coords=[];while(sy>=0&&sy<15&&sx>=0&&sx<15&&temp[sy][sx]){word+=temp[sy][sx].letter;coords.push([sy,sx]);sy+=dr;sx+=dc;}if(!scrabbleWordOK(word))return alert('"'+word+'" is not in the loaded word list.');const score=scrabbleScore(word,state.onlineMove,coords);const payload={placements:state.onlineMove.map(t=>({r:t.r,c:t.c,rackIndex:t.rackIndex,letter:t.letter})),board:temp,score};state.onlineMove=[];state.onlineSelected=null;sendOnline("scrabble_move",payload);});
 }else if(s.phase==="scrabble_done"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score);
  body='<div class="box"><div class="secret">'+esc(players.find(p=>p.id===scores[0]?.id)?.name||"Player")+' wins Scrabble!</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
}else if(s.phase==="trivia_question"){
  const answered=Number(priv.triviaAnsweredIndex)===Number(pub.questionIndex);
  const left=Math.max(0,30-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  body='<div class="box"><p class="muted">Question '+(Number(pub.questionIndex||0)+1)+' / 10 · Correct answer: 10 points. Fastest correct answer: +3 bonus. Time left: <b id="triviaTimer">'+left+'s</b></p><h2>'+esc(pub.question?.text||"Loading question…")+'</h2>'+(answered?'<div class="result">Your answer is locked. Waiting for the other players…</div>':'<div class="choice">'+(pub.question?.answers||[]).map((a,i)=>'<button data-trivia-answer="'+i+'">'+esc(a)+'</button>').join("")+'</div>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll("[data-trivia-answer]").forEach(b=>b.onclick=()=>sendOnline("trivia_answer",{answerIndex:Number(b.dataset.triviaAnswer)}));
 }else if(s.phase==="trivia_reveal"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score);
  body='<div class="box"><p class="muted">Question '+(Number(pub.questionIndex||0)+1)+' / 10 · Answer revealed</p><h2>'+esc(pub.question?.text||"Question")+'</h2><div class="secret">Correct answer: '+esc(pub.question?.answers?.[pub.correctIndex]||"—")+'</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="triviaNext">'+(Number(pub.questionIndex||0)>=9?'Show final scores':'Next question →')+'</button>':'<p class="muted">Waiting for host to continue…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("triviaNext")?.addEventListener("click",()=>sendOnline("trivia_next"));
 }else if(s.phase==="trivia_done"){
  const scores=(pub.scores||[]).slice().sort((a,b)=>b.score-a.score),top=scores[0]?.score??0,tied=scores.filter(x=>x.score===top);
  body='<div class="box"><div class="secret">'+(tied.length>1?'It’s a tie!':'🏆 '+esc(players.find(p=>p.id===pub.winnerId)?.name||"Winner")+' wins Trivia Battle!')+'</div>'+scores.map((x,i)=>'<div class="result">'+(i+1)+'. '+esc(players.find(p=>p.id===x.id)?.name||"Player")+' · '+x.score+' points</div>').join("")+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{try{await api("restart_room");await refreshOnline()}catch(e){alert(e.message)}});
 }else if(s.phase==="spy_round"){
  const isSpy=priv.role==="SPY";
  body='<div class="box"><h2>🕵️ Spyfall · Your secret card</h2><p class="muted">Only you can see this. Keep your screen private. Ask each other questions out loud to work out who the Spy is.</p><div class="secret">'+(isSpy?'YOU ARE THE SPY':esc(priv.location||"Secret location"))+'</div><p class="muted">'+(isSpy?'Blend in and try to discover the secret location. You may make one location guess.':'You know the location. Avoid saying it directly; ask questions that help identify the Spy.')+'</p>'+(isSpy?'<form id="spyGuessForm"><input id="spyLocationInput" maxlength="50" placeholder="Guess the secret location…"><button class="btn btn-dark" type="submit">Guess location</button></form>':'')+(s.isHost?'<button class="btn btn-dark" id="spyOpenVote">Open voting</button>':'<p class="muted">The host will open voting after the discussion.</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("spyGuessForm")?.addEventListener("submit",e=>{e.preventDefault();const guess=document.getElementById("spyLocationInput").value.trim();if(guess)sendOnline("spy_guess_location",{location:guess});});document.getElementById("spyOpenVote")?.addEventListener("click",()=>sendOnline("spy_open_vote"));
 }else if(s.phase==="spy_voting"){
  const voted=!!priv.spyVoted;
  body='<div class="box"><h2>🗳️ Who is the Spy?</h2><p class="muted">Everyone votes once. Choose another player you suspect.</p>'+(voted?'<div class="result">Your vote is locked. Waiting for the other players…</div>':onlineChoice(players,()=>{},me))+'</div>'+onlineModeration(s);
  shell(title,body);if(!voted)bindOnlineChoices(id=>sendOnline("spy_vote",{targetId:id}));
 }else if(s.phase==="spy_done"){
  body='<div class="box"><div class="secret">'+(pub.winner==="Group"?'The group wins!':'The Spy wins!')+'</div><div class="result">Secret location: '+esc(pub.location||"—")+'</div><div class="result">Spy: '+esc(players.find(p=>p.id===pub.spyId)?.name||"Unknown")+'</div><p class="muted">'+(pub.spyFound?'The group correctly identified the Spy.':pub.spyWon?'The Spy guessed the location correctly.':'The group did not identify the Spy.')+'</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{try{await api("restart_room");await refreshOnline()}catch(e){alert(e.message)}});
 }else if(s.phase==="draw_choose"){
  body='<div class="box"><h2>🎨 Your drawing turn</h2><p class="muted">Only you can see these three words. Choose one, then draw it without writing letters or numbers.</p>'+(pub.drawerId===me?(priv.wordChoices||[]).map(w=>'<button class="draw-word-choice" data-word="'+esc(w)+'">'+esc(w)+'</button>').join(''):'<p class="muted">Waiting for '+esc(players.find(p=>p.id===pub.drawerId)?.name||"the drawer")+' to choose a word…</p>')+'</div>'+onlineModeration(s);shell(title,body);play.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>sendOnline("draw_choose_word",{word:b.dataset.word}));
 }else if(s.phase==="draw_playing"){
  const left=Math.max(0,90-Math.floor((Date.now()-(pub.startedAt||Date.now()))/1000));
  body='<div class="box"><h2>'+esc(players.find(p=>p.id===pub.drawerId)?.name||"Drawer")+' is drawing</h2><p class="muted">Time left: <b id="drawTimer">'+left+'s</b> · Guess the word!</p><div class="draw-tools"><button type="button" data-color="#24222a" class="active">Black</button><button type="button" data-color="#e34c72">Pink</button><button type="button" data-color="#3976c8">Blue</button><button type="button" data-color="#31956a">Green</button><button type="button" data-color="#f0a42a">Orange</button><button type="button" id="drawClear">Clear</button></div><canvas id="drawCanvas" class="draw-canvas" width="800" height="600" aria-label="Shared drawing canvas"></canvas>'+(pub.drawerId===me?'<p class="muted">Draw here. Your secret word: <b>'+esc(priv.chosenWord||"")+'</b></p>':'<form id="drawGuessForm" class="draw-guess-row"><input id="drawGuessInput" maxlength="50" placeholder="Type your guess…" autocomplete="off"><button class="btn btn-dark" type="submit">Guess</button></form>')+'</div>'+onlineModeration(s);
  shell(title,body);
  const canvas=document.getElementById('drawCanvas'),ctx=canvas.getContext('2d');ctx.lineCap='round';ctx.lineJoin='round';ctx.fillStyle='#fff';ctx.fillRect(0,0,800,600);
  const paint=st=>{if(!Array.isArray(st.points)||!st.points.length)return;ctx.strokeStyle=st.color||'#24222a';ctx.lineWidth=st.width||7;ctx.beginPath();st.points.forEach((p,i)=>{const x=p.x*800,y=p.y*600;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});if(st.points.length===1)ctx.lineTo(st.points[0].x*800+.1,st.points[0].y*600+.1);ctx.stroke()};
  (pub.strokes||[]).forEach(paint);
  let color='#24222a',points=[],drawing=false;
  play.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{color=b.dataset.color;play.querySelectorAll('[data-color]').forEach(x=>x.classList.toggle('active',x===b));});
  if(pub.drawerId===me){
   const pos=e=>{const r=canvas.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))}};
   canvas.onpointerdown=e=>{drawing=true;window.__fdDrawing=true;points=[pos(e)];canvas.setPointerCapture(e.pointerId);ctx.strokeStyle=color;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(points[0].x*800,points[0].y*600)};
   canvas.onpointermove=e=>{if(!drawing)return;const p=pos(e);points.push(p);ctx.lineTo(p.x*800,p.y*600);ctx.stroke()};
   canvas.onpointerup=async()=>{if(!drawing)return;drawing=false;window.__fdDrawing=false;if(points.length>1)await sendOnline('draw_stroke',{points,color,width:7});else await refreshOnline();};
   canvas.onpointercancel=()=>{drawing=false;window.__fdDrawing=false;};
   document.getElementById('drawClear').onclick=()=>sendOnline('draw_clear');
  }
  const gf=document.getElementById('drawGuessForm');if(gf)gf.onsubmit=e=>{e.preventDefault();const v=document.getElementById('drawGuessInput').value.trim();if(v)sendOnline('draw_guess',{guess:v});};
  const timer=document.getElementById('drawTimer');if(left<=0&&s.isHost)sendOnline('draw_timeout');else if(timer)timer.textContent=left+'s';
 }else if(s.phase==="draw_reveal"){
  body='<div class="box"><h2>Round result</h2><div class="secret">'+esc(pub.answer||"Word revealed")+'</div><p class="result">'+(pub.winnerId?esc(players.find(p=>p.id===pub.winnerId)?.name||"Player")+' guessed correctly!':'Time is up — nobody guessed it.')+'</p><p class="muted">Round complete.</p>'+(s.isHost?'<button class="btn btn-dark" id="drawNext">Next drawer →</button>':'<p class="muted">Waiting for the host to continue…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById('drawNext')?.addEventListener('click',()=>sendOnline('draw_next'));
 }else if(s.phase==="draw_done"){
  body='<div class="box"><h2>Draw & Guess finished!</h2><p>Everyone has had a drawing turn. Nice game!</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again ↻</button>':'<p class="muted">Waiting for host to rematch…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById('restartOnline')?.addEventListener('click',async()=>{await api('restart_room');await refreshOnline()});
 
  const card=s.phase==="cards"?(priv.word||"Loading private card…"):({Killer:"🔴 KILLER",Doctor:"🩺 DOCTOR",Detective:"🕵️ DETECTIVE",Civilian:"👤 CIVILIAN"}[priv.role]||"Loading role…");
  const readyType=s.phase==="cards"?"imposter_ready":"mafia_ready";
  body='<div class="box"><p class="muted">Only you can see this private card. Do not show your screen to anyone.</p><div class="secret">'+esc(card)+'</div><button class="btn btn-dark" id="onlineReady">I’m ready — hide card</button></div>'+onlineModeration(s);
  shell(title,body);document.getElementById("onlineReady").onclick=()=>sendOnline(readyType);
 }else if(s.phase==="imposter_describe"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current);
  body='<div class="box"><h2>'+esc(who?.name||"Player")+'’s description turn</h2><p class="muted">Describe the secret out loud without saying the word. The Imposter must also describe and try to infer it.</p>'+(current===me?'<button class="btn btn-dark" id="onlineDone">Description done →</button>':'<p>Waiting for the current player…</p>')+'</div>'+onlineModeration(s);
  shell(title,body);document.getElementById("onlineDone")?.addEventListener("click",()=>sendOnline("imposter_description_done"));
 }else if(s.phase==="imposter_decision"){
  body='<div class="box"><h2>Discussion complete</h2><p>Host chooses whether to vote now or have one more description round.</p>'+(s.isHost?'<button class="btn btn-dark" id="voteNow">Vote now</button><button class="btn btn-light" id="moreRound">One more round</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);
  document.getElementById("voteNow")?.addEventListener("click",()=>sendOnline("imposter_open_vote"));document.getElementById("moreRound")?.addEventListener("click",()=>sendOnline("imposter_more_round"));
 }else if(s.phase==="imposter_voting"||s.phase==="imposter_revote"){
  body='<div class="box"><h2>'+(s.phase==="imposter_revote"?"Revote":"Vote for the Imposter")+'</h2><p class="muted">Choose one active player. Your vote is private.</p>'+onlineChoice(players,()=>{},me)+'</div>'+onlineModeration(s);shell(title,body);bindOnlineChoices(id=>sendOnline("imposter_vote",{targetId:id}));
 }else if(s.phase==="imposter_done"){
  body='<div class="box"><div class="secret">Group word: '+esc(pub.secretWord||"—")+'</div><p>Imposter word: '+esc(pub.secretImposterWord||"—")+'</p><div class="result">'+esc(players.find(p=>p.id===pub.imposterId)?.name||"Imposter")+' was the Imposter.</div><div class="result">'+esc(pub.winner||"")+' win!</div>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="fruit"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current),hand=priv.hand||[];
  body='<div class="box"><h2>'+esc(who?.name||"Player")+'’s turn</h2>'+(current===me?'<p class="muted">Choose one chit to pass face-down to the next player.</p><div class="choice">'+hand.map((f,i)=>'<button data-fruit-index="'+i+'">'+esc(f)+'</button>').join('')+'</div><button class="btn btn-light" id="fruitStopOnline">Stop my attempt & reveal my chits</button>':'<p class="muted">Waiting for '+esc(who?.name||"player")+' to pass one chit or stop.</p>')+'</div>'+onlineModeration(s);
  shell(title,body);play.querySelectorAll('[data-fruit-index]').forEach(b=>b.onclick=()=>sendOnline("fruit_pass",{index:Number(b.dataset.fruitIndex)}));document.getElementById("fruitStopOnline")?.addEventListener("click",()=>sendOnline("fruit_stop"));
 }else if(s.phase==="fruit_done"){
  body='<div class="box"><h2>Collect Fruits finished</h2>'+(pub.winnerId?'<div class="result">'+esc(players.find(p=>p.id===pub.winnerId)?.name||"Player")+' collected a full set and wins!</div>':'<div class="result">No full set was collected.</div>')+(pub.revealedCollections||[]).map(x=>'<p>'+esc(players.find(p=>p.id===x.playerId)?.name||"Player")+': '+esc((x.chits||[]).join(" "))+'</p>').join('')+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="burn_question"){
  const current=pub.order?.[pub.turnIndex],who=players.find(p=>p.id===current);
  const nextId=pub.order?.[(Number(pub.turnIndex||0)+1)%(pub.order?.length||1)],nextPlayer=players.find(p=>p.id===nextId);
  body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(who?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PASS PHONE TO</small><strong>'+esc(nextPlayer?.name||"Player")+'</strong></div></div>'+(current===me?'<p class="muted">Write a question for '+esc(nextPlayer?.name||"the adjacent player")+'. Only that player receives it privately.</p><textarea id="burnQOnline" rows="3" placeholder="Who in this group always…?"></textarea><button class="btn btn-dark" id="burnAskOnline">Send private question →</button>':'<p class="muted">Waiting for '+esc(who?.name||"the questioner")+' to send a question for '+esc(nextPlayer?.name||"the next player")+'…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("burnAskOnline")?.addEventListener("click",()=>sendOnline("burn_question",{question:document.getElementById("burnQOnline").value}));
 }else if(s.phase==="burn_pick"){
  const asker=players.find(p=>p.id===pub.askerId),target=players.find(p=>p.id===pub.targetId);
  if(me===pub.targetId)body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>YOUR TURN · PHONE WITH</small><strong>'+esc(target?.name||"You")+'</strong></div></div><p><b>Private question:</b></p><div class="secret" style="font-size:19px">'+esc(priv.incomingQuestion||"")+'</div><p class="muted">Choose who the question is about. Heads and Tails each have a 50% chance.</p>'+onlineChoice(players,()=>{})+'</div>';
  else body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(target?.name||"Player")+'</strong></div></div><p class="muted">Waiting for '+esc(target?.name||"the adjacent player")+' to make their private choice…</p></div>';
  body+=onlineModeration(s);shell(title,body);if(me===pub.targetId)bindOnlineChoices(id=>sendOnline("burn_pick",{chosenId:id}));
 }else if(s.phase==="burn_reveal"){
  const reveal=priv.burnReveal;
  let coinFlipping=false;if(reveal){const coinKey=String(s.roomId||s.code)+":"+pub.turnIndex+":"+pub.askerId;if(coinKey!==burnCoinKey){burnCoinKey=coinKey;burnCoinStartedAt=Date.now()}coinFlipping=Date.now()-burnCoinStartedAt<2500;}const asker=players.find(p=>p.id===pub.askerId),target=players.find(p=>p.id===pub.targetId);body='<div class="box"><div class="burn-player-grid"><div class="burn-player-card"><small>QUESTION FROM</small><strong>'+esc(asker?.name||"Player")+'</strong></div><div class="burn-player-card target"><small>PHONE WITH</small><strong>'+esc(target?.name||"Player")+'</strong></div></div>'+(reveal?(coinMarkup(reveal.heads,coinFlipping)+(coinFlipping?'<p class="muted">The coin is flipping…</p>':'<div class="result">'+(reveal.heads?esc(players.find(p=>p.id===reveal.chosenId)?.name||"Selected player")+" was selected.":"The answer stays secret 🤫")+'</div>')+(reveal.repeated&&!coinFlipping?'<div class="result fire-pop">🔥 The bridge is burning!</div>':'')):'<p class="muted">Private result is visible only to the questioner and adjacent player.</p>')+(me===pub.askerId&&!coinFlipping?'<button class="btn btn-dark" id="burnNextOnline">Next turn →</button>':'')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("burnNextOnline")?.addEventListener("click",()=>sendOnline("burn_next"));
 }else if(s.phase==="burn_done"){
  body='<div class="box"><h2>🔥 Burning Bridges ended</h2><p>The room has fewer than 5 active players, so the game has ended.</p>'+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else if(s.phase==="mafia_kill"||s.phase==="mafia_doctor"||s.phase==="mafia_detective"){
  const role=priv.role,required=s.phase==="mafia_kill"?"Killer":s.phase==="mafia_doctor"?"Doctor":"Detective",action=s.phase==="mafia_kill"?"killer_target":s.phase==="mafia_doctor"?"doctor_save":"detective_guess";
  const roleMatches=role===required;
  body='<div class="box"><h2>'+(s.phase==="mafia_kill"?"🌙 Killer turn":s.phase==="mafia_doctor"?"🩺 Doctor turn":"🕵️ Detective turn")+'</h2>'+(roleMatches?'<p class="muted">'+(required==="Killer"?"Choose the person to target.":required==="Doctor"?"Choose one person to save, including yourself.":"Guess who you think is a Killer.")+'</p>'+onlineChoice(players,()=>{}):'<p class="muted">Your role does not act in this phase. Keep your role secret.</p>')+'</div>'+onlineModeration(s);shell(title,body);if(roleMatches)bindOnlineChoices(id=>sendOnline(action,{targetId:id}));
 }else if(s.phase==="mafia_discussion"){
  const left=Math.max(0,Math.ceil(((pub.discussionEndsAt||Date.now())-Date.now())/1000));if(left<=0&&s.isHost&&autoEndedRound!==pub.round){autoEndedRound=pub.round;setTimeout(()=>sendOnline('mafia_discussion_done'),0)}
  const chat=s.chat||[];
  body='<div class="box">'+(pub.result||[]).map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<h2>💬 Discussion · '+String(Math.floor(left/60)).padStart(2,"0")+':'+String(left%60).padStart(2,"0")+'</h2><p class="muted">Discuss who seems suspicious. Do not reveal your role.</p><div class="arcade-chat">'+chat.map(m=>'<p><b>'+esc(players.find(p=>p.id===m.playerId)?.name||"Player")+'</b>: '+esc(m.text)+'</p>').join('')+'</div><div class="arcade-row"><input id="mafChatInput" maxlength="300" placeholder="Write a message…"><button class="btn btn-light" id="mafChatSend">Send</button></div>'+(s.isHost?'<button class="btn btn-dark" id="endTalk">End discussion & vote</button>':'')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("mafChatSend")?.addEventListener("click",()=>{const text=document.getElementById("mafChatInput").value.trim();if(text)sendOnline("chat_message",{text})});document.getElementById("endTalk")?.addEventListener("click",()=>sendOnline("mafia_discussion_done"));
 }else if(s.phase==="mafia_vote"){
  body='<div class="box"><h2>🗳️ Vote out a player</h2><p class="muted">Choose one active player. Your vote is private.</p>'+onlineChoice(players,()=>{},me)+'</div>'+onlineModeration(s);shell(title,body);bindOnlineChoices(id=>sendOnline("mafia_vote",{targetId:id}));
 }else if(s.phase==="mafia_done"){
  body='<div class="box">'+(pub.result||[]).map(x=>'<div class="result">'+esc(x)+'</div>').join('')+'<div class="secret">🏆 '+esc(pub.winner||"")+' win!</div><h2>All roles revealed</h2>'+players.map(p=>'<div class="result">'+esc(p.name)+' · '+esc(p.role||"Unknown")+(p.active===false?' · eliminated':'')+'</div>').join('')+(s.isHost?'<button class="btn btn-dark" id="restartOnline">Play again</button>':'<p class="muted">Waiting for host to restart…</p>')+'</div>'+onlineModeration(s);shell(title,body);document.getElementById("restartOnline")?.addEventListener("click",async()=>{await api("restart_room");await refreshOnline()});
 }else{
  body='<div class="box"><p class="muted">Waiting for the next game phase…</p></div>'+onlineModeration(s);shell(title,body);
 }
 bindModeration();renderingOnline=false;
}

play.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!window.FriendDeckPlayArcadeSound)return;window.FriendDeckPlayArcadeSound(state?.id,state?.phase);});
hub.addEventListener('click',e=>{const help=e.target.closest('[data-help]');if(help){e.preventDefault();showGameGuide(help.dataset.help);return;}const b=e.target.closest('[data-game]');if(!b)return;e.preventDefault();openGameMode(b.dataset.game);});
try{
 const saved=JSON.parse(sessionStorage.getItem("friendArcadeSession")||"null");
 const game=saved&&games.find(g=>g[0]===saved.gameType);
 if(saved&&saved.roomId&&saved.token&&game){
  online={...saved,snapshot:null,privateState:{}};lastRenderedSnapshot="";
  state={id:game[0],title:game[2],min:game[3],max:game[4]};
  show("arcadePlay");
  refreshOnline().then(()=>{if(online&&!pollHandle)pollHandle=setInterval(refreshOnline,1300);});
 }
}catch{clearOnlineSession();}
})();