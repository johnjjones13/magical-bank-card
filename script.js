const W='#ffffff',D='#17151f';
/* name, title, background, panel, frame, text, reward, catch, verdict score */
const C=[
['Blue','The Blinking Fortune','#1D4ED8','#2563EB','#1E40AF',W,'$0.20 per natural blink','Every 500th blink, you sneeze. Eyes-open sneezers lose focus instead.',95],
['Red','The Immediate Fortune','#DC2626','#C81E1E','#EF4444',W,'$400,000, once, now','For a year, everyone you know hears you’re rich.',85],
['Green','The Walking Fortune','#15803D','#166534','#16A34A',W,'$0.40 per step','Every paid step squeaks.',90],
['Yellow','The Sleeping Fortune','#FDE047','#FACC15','#FEF08A',D,'$40 per hour of sleep','You sleep-talk and answer any question honestly.',80],
['Purple','The Beating Fortune','#6B21A8','#7E22CE','#581C87',W,'$0.02 per heartbeat','Above 100 bpm, people nearby can hear your heart.',88],
['Orange','The Flushing Fortune','#F97316','#FB923C','#EA580C',D,'$4 per bathroom visit','Every paid visit, the toilet paper is just out of reach.',55],
['Black','The Scolding Fortune','#09090B','#18181B','#DC2626',W,'$2,000 per genuine scolding','No bribes, and no provoking it.',60],
['Gray','Real Gambler’s Ruin','#6B7280','#4B5563','#9CA3AF',W,'$0.62 per blink, heartbeat or step','50% chance per payout of a one-hour blackout.',5],
['White','The Shower Gamble','#F8FAFC','#FFFFFF','#38BDF8',D,'40%: keep $1.24 per shower','60%: lose $2.48 instead.',3],
['Pink','The Blessing and the Vision','#F9A8D4','#F472B6','#EC4899',D,'Daily: 0.1% of the Blue, Green and Purple rate, plus a blessing','Rising chance of visions of Heaven or Hell.',30],
['Crimson','Death’s Wish','#881337','#9F1239','#7F1D1D',W,'$40,000 every second','Hourly 99.99% chance to lose a year of life.',1],
['Teal','The Mind Twister','#0F766E','#115E59','#0D9488',W,'$400 per new good memory','Fading music in your head; its last stage is death.',4],
['Gold','The Midas Curse','#D4AF37','#B8860B','#EAB308',D,'$4,000 per genuine compliment','Every tenth admirer becomes a gold statue.',15],
['Silver','The Unpaid Intern','#C0C0C0','#CBD5E1','#A8A9AD',D,'$200 per hour of doing nothing','Each payment wakes a household object.',45],
['Cyan','The Unemployed Genius','#22D3EE','#67E8F9','#06B6D4',D,'$800 per object taught, one new student a day','It stays arrogant about its one lesson.',65],
['Navy','The Dream Collector','#172554','#1E3A8A','#CBD5E1',W,'$2,000 per dream retold','Each $4,000 erases a cherished childhood memory.',25],
['Lime','The Lucky Disaster','#84CC16','#A3E635','#65A30D',D,'Weekly: $40 to $40,000','10% chance of six months without luck.',35],
['Ivory','The Benevolent Burden','#F2E8CF','#FFFFF0','#8C6239',D,'$8,000 per misfortune prevented','An equal inconvenience becomes yours.',50],
['Ebony','The Black Debt','#3B2F2A','#292524','#555D50',W,'$800,000 loan','Repay $80,000 a year, up to $2 million, or lose possessions.',20],
['Violet','The Road Not Taken','#8B5CF6','#7C3AED','#A78BFA',W,'$40,000 per major life decision','Never learn how the other choice went.',null],
['Amber','The Comeback Clause','#B45309','#D97706','#F59E0B',W,'$4,000 per real comeback','Lose the quality that got you through.',40],
['Magenta','The Unlikely Fortune','#C026D3','#D946EF','#A21CAF',W,'$40,000 per lucky long shot','An equally unlikely misfortune 24 hours later.',42]];
const $=id=>document.getElementById(id);
const style=c=>`background:${c[2]};color:${c[5]};border-color:${c[4]}`;
let pair,done,since;
const mem={};
const get=k=>{if(k in mem)return mem[k];try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function deal(saved){
  const a=Math.random()*C.length|0;let b=Math.random()*(C.length-1)|0;if(b>=a)b++;
  pair=saved?saved.p.map(n=>C[n]):[C[a],C[b]];done=false;
  $('stage').setAttribute('class','stage');$('result').innerHTML='';
  $('hands').innerHTML=pair.map((c,i)=>{const x=i?300:60,s=i?230:130;return `<g class="arm" id="a${i}"><path d="M${s} 190L${x} 260" stroke="#a9a6c0" stroke-opacity=".05" stroke-width="28" stroke-linecap="round"/><g class="card pick" id="c${i}" tabindex="0" role="button" aria-label="Choose the ${c[0]} card" data-i="${i}"><rect x="${x-33}" y="200" width="66" height="96" rx="8" fill="${c[2]}" stroke="${c[4]}" stroke-width="4"/><text x="${x}" y="240" text-anchor="middle" fill="${c[5]}" font-size="15" font-weight="bold">${c[0]}</text><g transform="translate(${x} 296) scale(${i?-1:1} 1)" fill="#0d0c14" stroke="#b9b6cc" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-18 60L-16 46C-26 22-24-4-10-22C-4-30 7-25 3-15C-3-2-3 8 4 16C16 10 28 8 33 4C41 14 36 28 22 38L20 60"/><path d="M33-36c14-2 15 11 0 12zM33-23c16-2 17 12 0 13zM33-9c14-1 14 11 0 12z"/><path fill="none" d="M-8-20q5-6 9-1M-19 2q6 4 13 2M-20 18q5 3 9 2M8 24q10-2 17-11M-2 34q8 6 6 18M38-30h3M39-16h3M37-3h3"/></g></g></g>`}).join('');
}
function choose(i,at){
  if(done)return;done=true;
  since=at||Date.now();
  if(!at)set('day',{t:since,p:pair.map(c=>C.indexOf(c)),i});
  const c=pair[i],o=pair[1-i];
  $('stage').classList.add('up'+i);
  let v='Some roads stay unknown. You will never learn how the other choice would have turned out.';
  if(c[8]!==null){
    if(o[8]===null)v='Your pick is made. The Violet road you passed up can’t be measured.';
    else v=c[8]>o[8]?`Good call. This was the better pick over ${o[0]}.`:`${o[0]} (${o[1]}) would have been the better pick.`;
  }
  $('result').innerHTML=`<div class="panel" style="${style(c)}"><h2>${c[0]}: ${c[1]}</h2><p><b>Reward:</b> ${c[6]}</p><p><b>Catch:</b> ${c[7]}</p><p><b>${v}</b></p><a href="#${c[0].toLowerCase()}">Read the wiki page</a></div><p role="status"><b>You have chosen your card for today. Come back 24 hours later.</b><br>Next pick: ${new Date(since+864e5).toLocaleString()}</p>`;
}
$('hands').onclick=e=>{const g=e.target.closest('.pick');if(g)choose(+g.dataset.i)};
$('hands').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('hands').onclick(e)}};
const G=[['The original seven',0,7],['The first experimental cards',7,11],['Psychological and supernatural',11,15],['The remaining cards',15,22]];
$('all').innerHTML=G.map(g=>`<h3>${g[0]}</h3><div class="grid">${C.slice(g[1],g[2]).map((c,k)=>`<div><button class="tile" data-i="${g[1]+k}" style="${style(c)}"></button><a href="#${c[0].toLowerCase()}">Wiki page</a></div>`).join('')}</div>`).join('');
function face(t,flip){
  const n=+t.dataset.i,c=C[n];t.dataset.f=flip?1:'';
  t.innerHTML=flip?`<b>Fortune Bank</b><span style="background:${c[3]};width:40px;height:28px;border-radius:6px"></span><span>•••• •••• •••• ${String(n+1).padStart(4,'0')}</span><small>CARDHOLDER · ${c[0]}</small>`
  :`<b>${c[0]}<small>${c[1]}</small></b><span style="background:${c[3]};border-radius:8px;padding:8px">${c[6]}</span><small>Catch: ${c[7]}</small>`;
}
document.querySelectorAll('.tile').forEach(t=>{face(t);t.onclick=()=>face(t,!t.dataset.f)});
function life(){
  const n=get('life'),c=C[n];
  if(c){$('life').innerHTML=`<div class="panel" style="${style(c)}"><h3>${c[0]}: ${c[1]}</h3><p>${c[6]}</p><p>Catch: ${c[7]}</p><p><b>Yours for life.</b></p></div>`;return}
  $('life').innerHTML=`<p>One card, once. It can’t be changed.</p><select id="sel" class="main" aria-label="Lifetime card">${C.map((c,i)=>`<option value="${i}">${c[0]}: ${c[1]}</option>`).join('')}</select> <button class="main" id="ask">Choose for life</button>`;
  let sure=false;
  $('sel').onchange=()=>{sure=false;$('ask').textContent='Choose for life'};
  $('ask').onclick=()=>{if(!sure){sure=true;$('ask').textContent='Tap again to confirm forever';return}if(get('life')===null)set('life',+$('sel').value);life()};
}
function today(){
  const d=get('day');
  if(d&&Date.now()-d.t<864e5){deal(d);choose(d.i,d.t)}else deal();
}
life();today();
setInterval(()=>{if(done&&Date.now()-since>=864e5)deal()},30000);
const N={
Blue:'Natural blinks pay. People who can sneeze with their eyes open lose focus for the length of the sneeze.',
Black:'The scolding must be genuine. The holder cannot take or offer bribes, and must not provoke anyone.',
Gray:'With a 50% blackout chance on each payout, the holder averages two payouts before passing out.',
White:'On a losing shower, the loss replaces the reward. On average, the holder loses money.',
Crimson:'With 50 years of life left, the holder would last about two days.',
Teal:'Every 10 memories carries a one in three chance of the music starting. Each later threshold moves to the next stage.',
Cyan:'The object proves its lesson by answering a question. It can learn only one thing. One new student per day.',
Navy:'At this rate, a childhood memory is lost every two dreams.',
Lime:'A curse lasts six months.',
Ebony:'Each yearly payment is 10% of the original loan. Reaching the cap takes 25 years.',
Violet:'The holder can never find out what the other choice would have led to.'};
const L={
Blue:['I wanted a fortune that arrives without being asked for. You will blink about fourteen thousand times today. You have never once counted. Now you will.','Every five hundredth blink, I take a sneeze as my share. I have watched one arrive during a proposal, one during a eulogy and one while threading a needle. I regret none of them. Those who can sneeze with their eyes open thought they had escaped me. They merely stare into nothing until it passes.','Do nothing. This is the entire strategy, and you will find it surprisingly difficult. The moment you think about blinking, you will blink strangely. Schedule delicate work just after a sneeze, when the next is furthest away.','A holder fluttered their eyelids for an entire evening. I left a card in their pocket: “Blink naturally.” The following night they fluttered again, more subtly, as though I might not notice. Their blinks paid nothing for a week. The sneezes continued.'],
Red:['Some people cannot wait. I made this one for them. It pays everything at once, and then it is finished with you. I am not.','The money is real and entirely yours. So is the news. For one year, everyone you know hears that you are rich. I do not tell them how much. I let them guess, and people guess generously.','Decide how you will say no before the first call. Then decide how you will say it to your mother. Spend slowly, since there is no second payment.','One holder moved abroad and told nobody the address. It was a fine plan. After their warning, they changed their name as well. Their relatives found them within the week and stayed for the month.'],
Green:['I wanted to hear money coming. I added the squeak first and the fortune second.','Holders tend to buy quieter shoes. This has never helped. The squeak does not live in the shoe. It does not live in the floor either, though one holder replaced theirs twice to make certain.','Walk outdoors, where no one minds. Parks are kind to you. Libraries, funerals and games of hide-and-seek are not. Learn which of your friends find it charming.','A holder strapped their legs to a machine and went to lunch. I sent the warning. They bought a second machine. For a week, their unpaid steps squeaked too.'],
Yellow:['People spend a third of their lives producing nothing. I found that wasteful, and also an opportunity.','While you sleep, you answer. Any question, truthfully. You remember none of it in the morning, so you must judge what happened by the face across the pillow.','Sleep alone, or beside someone who has no questions left. Lock the door. Do not nap on trains.','One holder played loud noise through the night so nobody could hear the answers. I warned them. When they tried again, their sleep paid nothing for a week, and they talked in the daytime instead.'],
Purple:['This is the only card that pays you simply for continuing. I am fond of the symmetry: the longer you stay, the longer I have something to watch.','Above one hundred beats a minute, those near you can hear it. They rarely mention it the first time. They look around for a drum. Then they look at you.','Keep calm. Take the stairs slowly. Never play cards for money, and think carefully before standing beside anyone you admire.','A holder kept their heart racing on purpose for the extra beats. I advised them to stop. They did not. The beats paid nothing for a week, but remained perfectly audible.'],
Orange:['Not every entertainment needs to be grand. A person, a locked door and an empty stretch of arm is enough for me.','Each paid visit, the paper is just out of reach. Not gone. I would never be so cruel as to remove it. It is exactly one finger further than you are.','Check before you sit. Check again, because it moves. Some holders carry their own, and discover that their pockets have become very deep.','A holder began stepping in and out of the bathroom a hundred times a day. A visit without business is not a visit, and pays nothing. After the second attempt, neither did their real ones, for a week.'],
Black:['Everyone is scolded eventually. I thought someone ought to be paid for it.','It pays for the genuine article: the raised voice that means it. Theatre earns nothing. Neither does a friend doing you a favour. I can tell the difference, even when you cannot.','There is none, which is the point. Live your life. When it goes badly, collect. You may not buy the anger, and you may not go looking for it.','A holder started arriving late on purpose. They received their one warning. They then forgot an anniversary, very deliberately. The next month of scoldings was entirely free of charge, and they were thorough ones.']};
const slug=c=>c[0].toLowerCase();
const link=c=>`<a href="#${slug(c)}">${c[0]}: ${c[1]}</a>`;
function route(){
  const h=location.hash.slice(1),n=C.findIndex(c=>slug(c)===h),c=C[n];
  $('wiki').hidden=!c;$('home').hidden=!!c;
  if(!c)return;
  const g=G.find(g=>n>=g[1]&&n<g[2]);
  const S=[['Reward',c[6]+'.'],['Catch',c[7]]];
  if(N[c[0]])S.push(['Rules and notes',N[c[0]]]);
  if(L[c[0]])['Origin','Lore','Strategy','Known loopholes'].forEach((t,i)=>S.push([t,L[c[0]][i]]));
  $('wiki').style.setProperty('--tint',c[2]);
  $('wiki').style.setProperty('--edge',c[4]);
  $('wiki').innerHTML=`<header class="bar"><a href="#home">\u2190 Main page</a>
  <input id="find" list="names" placeholder="Search the wiki" aria-label="Search the wiki"><datalist id="names">${C.map(x=>`<option value="${x[0]}: ${x[1]}">`).join('')}</datalist></header>
  <h1>${c[1]}</h1><p class="from">From Magical Card Wiki</p>
  <article>
  ${L[c[0]]?`<div class="notice" role="note"><span aria-hidden="true">!</span><div><b>Potential spoilers</b><p>This article contains the Dealer\u2019s own notes, including known loopholes. If you do not wish to read them, you can <a href="#home">view a different page</a>.</p><small>Content: Origin, lore, strategy and loopholes</small></div><button aria-label="Dismiss notice">\u00d7</button></div>`:''}
  <p><i>For the other cards in this group, see <a data-s="more">See also</a>.</i></p>
  <aside class="box"><h3 style="${style(c)}">${c[1]}</h3><div class="art" style="${style(c)}">${c[0]}</div><dl><dt>Group</dt><dd>${g[0]}</dd><dt>Color</dt><dd>${c[2]}</dd><dt>Reward</dt><dd>${c[6]}</dd><dt>Catch</dt><dd>${c[7]}</dd></dl></aside>
  <p><b>${c[1]}</b> is the ${c[0]} card of the Magical Card Collection, invented by the Dealer for his own amusement.</p>
  ${S.map(s=>`<details open><summary><h2>${s[0]}</h2></summary><p>${s[1]}</p></details>`).join('')}
  ${L[c[0]]?'<p><i>Written by the Dealer.</i></p>':''}
  <details open id="smore"><summary><h2>See also</h2></summary><ul>${C.slice(g[1],g[2]).filter(x=>x!==c).map(x=>`<li>${link(x)}</li>`).join('')}<li><a href="#${slug(C[Math.random()*C.length|0])}">Random card</a></li></ul></details>
  <footer class="cats">Category: ${g[0]}</footer></article>`;
  $('wiki').querySelector('[data-s]').outerHTML='<button class="jump">See also</button>';
  $('wiki').querySelector('.jump').onclick=()=>{$('smore').open=true;$('smore').scrollIntoView()};
  const x=$('wiki').querySelector('.notice button');if(x)x.onclick=()=>x.parentNode.remove();
  $('find').onchange=e=>{const q=e.target.value.toLowerCase();const x=q&&C.find(x=>(x[0]+': '+x[1]).toLowerCase().includes(q));if(x)location.hash=slug(x)};
  scrollTo(0,0);
}
addEventListener('hashchange',route);route();
