const W='#ffffff',D='#17151f';
/* name, title, background, panel, frame, text, reward, catch, verdict score */
const C=[
['Blue','The Blinking Fortune','#1D4ED8','#2563EB','#1E40AF',W,'$0.20 per natural blink','Every 500th blink, you sneeze. Eyes-open sneezers lose focus instead.',95],
['Red','The Immediate Fortune','#DC2626','#C81E1E','#EF4444',W,'$400,000, once, now','For a year, everyone you know hears you’re rich.',85],
['Green','The Walking Fortune','#15803D','#166534','#16A34A',W,'$0.40 per step','Every paid step squeaks.',90],
['Yellow','The Sleeping Fortune','#FDE047','#FACC15','#FEF08A',D,'$40 per hour of sleep','You sleep-talk and answer any question honestly.',80],
['Purple','The Beating Fortune','#6B21A8','#7E22CE','#581C87',W,'$0.02 per heartbeat','Above 100 bpm, people nearby can hear your heart.',88],
['Orange','The Flushing Fortune','#F97316','#FB923C','#EA580C',D,'$40 per bathroom visit','Every paid visit, the toilet paper is just out of reach.',65],
['Black','The Scolding Fortune','#09090B','#18181B','#DC2626',W,'$10,000 per genuine scolding','No bribes, and no provoking it.',70],
['Gray','Real Gambler’s Ruin','#6B7280','#4B5563','#9CA3AF',W,'$0.62 per blink, heartbeat or step','50% chance per payout of a one-hour blackout.',5],
['White','The Shower Gamble','#F8FAFC','#FFFFFF','#38BDF8',D,'40%: keep $1.24 per shower','60%: lose $2.48 instead.',3],
['Pink','The Blessing and the Vision','#F9A8D4','#F472B6','#EC4899',D,'Daily: 0.1% of the day’s Blue, Green and Purple total, plus a blessing','Rising chance of visions of Heaven or Hell.',30],
['Crimson','Death’s Wish','#881337','#9F1239','#7F1D1D',W,'$40,000 every second','Hourly 99.99% chance to lose a year of life.',1],
['Teal','The Mind Twister','#0F766E','#115E59','#0D9488',W,'$400 per new good memory','Constant music in your head that cannot be paused, avoided or forgotten; its last stage is death.',4],
['Gold','The Midas Curse','#D4AF37','#B8860B','#EAB308',D,'$4,000 per genuine compliment','Every tenth admirer becomes a gold statue.',15],
['Silver','The Unpaid Intern','#C0C0C0','#CBD5E1','#A8A9AD',D,'$200 per hour of doing nothing','Each payment wakes a household object.',45],
['Cyan','The Unemployed Genius','#22D3EE','#67E8F9','#06B6D4',D,'$800 per object taught, one new student a day','It stays arrogant about its one lesson.',65],
['Navy','The Dream Collector','#172554','#1E3A8A','#CBD5E1',W,'$2,000 per dream retold','Each $4,000 erases a cherished childhood memory.',25],
['Lime','The Lucky Disaster','#84CC16','#A3E635','#65A30D',D,'Weekly: $40 to $40,000','10% chance of six months without luck, when it pays only $40 a week.',35],
['Ivory','The Benevolent Burden','#F2E8CF','#FFFFF0','#8C6239',D,'$8,000 per misfortune prevented','An equal inconvenience becomes yours.',50],
['Ebony','The Black Debt','#3B2F2A','#292524','#555D50',W,'$800,000 loan','Repay $80,000 a year, up to $2 million, or lose possessions.',20],
['Violet','The Road Not Taken','#8B5CF6','#7C3AED','#A78BFA','#000000','$40,000 per major life decision','Never learn how the other choice went.',null],
['Amber','The Comeback Clause','#B45309','#D97706','#F59E0B',W,'$500,000 per real comeback','Lose the quality that got you through.',55],
['Magenta','The Unlikely Fortune','#C026D3','#D946EF','#A21CAF',W,'$40,000 per lucky long shot','An equally unlikely misfortune 24 hours later.',42]];
const PT={Amber:D,Magenta:D,Violet:W}; /* reward panel text */
const $=id=>document.getElementById(id);
const style=c=>`background:${c[2]};color:${c[5]};border-color:${c[4]}`;
let pair,done,since;
const mem={};
const get=k=>{if(k in mem)return mem[k];try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const offer=(()=>{
  const q=typeof location.search==='string'?new URLSearchParams(location.search).get('offer'):null;
  const p=(q||'').toLowerCase().split(',').map(n=>C.findIndex(c=>c[0].toLowerCase()===n));
  return p.length===2&&p[0]>=0&&p[1]>=0&&p[0]!==p[1]?p:null;
})();
function deal(saved){
  const a=Math.random()*C.length|0;let b=Math.random()*(C.length-1)|0;if(b>=a)b++;
  pair=saved?saved.p.map(n=>C[n]):offer?offer.map(n=>C[n]):[C[a],C[b]];done=false;
  if(offer){
    const same=!saved||offer.every(n=>saved.p.includes(n));
    $('offer').textContent=same?'A friend was offered these two cards. What would you take?':`A friend was offered ${C[offer[0]][0]} or ${C[offer[1]][0]}. You have already picked today. Open this link again tomorrow to choose.`;
  }else $('offer').textContent='';
  const last=!saved&&past(Date.now());
  if(last)$('offer').textContent+=` \u201cLast time you took ${C[last[1]][0]}. Still sure?\u201d`;
  $('stage').setAttribute('class','stage');$('result').innerHTML='';
  $('hands').innerHTML=pair.map((c,i)=>{const x=i?300:60,s=i?230:130;return `<g class="arm" id="a${i}"><path d="M${s} 190L${x} 260" stroke="#a9a6c0" stroke-opacity=".05" stroke-width="28" stroke-linecap="round"/><g class="card pick" id="c${i}" tabindex="0" role="button" aria-label="Choose the ${c[0]} card" data-i="${i}"><rect x="${x-33}" y="200" width="66" height="96" rx="8" fill="${c[2]}" stroke="${c[4]}" stroke-width="4"/><text x="${x}" y="240" text-anchor="middle" fill="${c[5]}" font-size="15" font-weight="bold">${c[0]}</text><g transform="translate(${x} 296) scale(${i?-1:1} 1)" fill="#0d0c14" stroke="#b9b6cc" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-18 60L-16 46C-26 22-24-4-10-22C-4-30 7-25 3-15C-3-2-3 8 4 16C16 10 28 8 33 4C41 14 36 28 22 38L20 60"/><path d="M33-36c14-2 15 11 0 12zM33-23c16-2 17 12 0 13zM33-9c14-1 14 11 0 12z"/><path fill="none" d="M-8-20q5-6 9-1M-19 2q6 4 13 2M-20 18q5 3 9 2M8 24q10-2 17-11M-2 34q8 6 6 18M38-30h3M39-16h3M37-3h3"/></g></g></g>`}).join('');
}
function choose(i,at){
  if(done)return;done=true;
  since=at||Date.now();
  if(!at){const p=pair.map(c=>C.indexOf(c));set('day',{t:since,p,i});record(since,p[i],p[1-i]);}
  const c=pair[i],o=pair[1-i];
  $('stage').classList.add('up'+i);
  let v='Some roads stay unknown. You will never learn how the other choice would have turned out.';
  if(c[8]!==null){
    if(o[8]===null)v='Your pick is made. The Violet road you passed up can’t be measured.';
    else v=c[8]>o[8]?`Good call. This was the better pick over ${o[0]}.`:`${o[0]} (${o[1]}) would have been the better pick.`;
  }
  $('result').innerHTML=`<div class="panel" style="${style(c)}"><h2>${c[0]}: ${c[1]}</h2><p><b>Reward:</b> ${c[6]}</p><p><b>Catch:</b> ${c[7]}</p><p><b>${v}</b></p><a href="#${c[0].toLowerCase()}">Read the wiki page</a></div><p role="status"><b>You have chosen your card for today. Come back 24 hours later.</b><br>Next pick: ${new Date(since+864e5).toLocaleString()}</p>`;
  const last=past(since);
  if(last)$('result').insertAdjacentHTML('beforeend',`<p><i>\u201c${C[last[1]]===pair[i]?'The same as before. Consistent. That is not always the same as right.':'You changed your mind. Was it something I said?'}\u201d</i></p>`);
  $('result').insertAdjacentHTML('beforeend','<button class="main" id="share">Share your pick</button><p id="shared" role="status"></p>');
  $('share').onclick=()=>share(i);
}
$('hands').onclick=e=>{const g=e.target.closest('.pick');if(g)choose(+g.dataset.i)};
$('hands').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('hands').onclick(e)}};
const G=[['The original seven',0,7],['The first experimental cards',7,11],['Psychological and supernatural',11,15],['The remaining cards',15,22]];
$('all').innerHTML=G.map(g=>`<h3>${g[0]}</h3><div class="grid">${C.slice(g[1],g[2]).map((c,k)=>`<div><button class="tile" data-i="${g[1]+k}" style="${style(c)}"></button><a href="#${c[0].toLowerCase()}">Wiki page</a></div>`).join('')}</div>`).join('');
function face(t,flip){
  const n=+t.dataset.i,c=C[n];t.dataset.f=flip?1:'';
  t.innerHTML=flip?`<b>Fortune Bank</b><span style="background:${c[3]};width:40px;height:28px;border-radius:6px"></span><span>•••• •••• •••• ${String(n+1).padStart(4,'0')}</span><small>CARDHOLDER · ${c[0]}</small>`
  :`<b>${c[0]}<small>${c[1]}</small></b><span style="background:${c[3]};color:${PT[c[0]]||c[5]};border-radius:8px;padding:8px">${c[6]}</span><small>Catch: ${c[7]}</small>`;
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
async function share(i){
  const [a,b]=pair;
  const url=`https://mbc.jjj13.workers.dev/?offer=${a[0].toLowerCase()},${b[0].toLowerCase()}`;
  const text=`The Dealer offered me ${a[0]} or ${b[0]}. I took ${pair[i][0]}.\nWhat would you take?`;
  try{
    if(navigator.share){await navigator.share({text,url});return}
    await navigator.clipboard.writeText(text+'\n'+url);
    $('shared').textContent='Copied. Send it to someone.';
  }catch(e){
    if(e.name!=='AbortError')$('shared').textContent=`Copy this: ${text} ${url}`;
  }
}
/* the latest earlier pick from this same pair */
function past(before){
  const p=pair.map(c=>C.indexOf(c));
  return (get('hist')||[]).filter(x=>x[0]<before&&p.includes(x[1])&&p.includes(x[2])).pop();
}
function record(t,a,b){
  set('hist',[...(get('hist')||[]),[t,a,b]].slice(-100));showPicks();
}
function remark(list){
  if(list.length<2)return 'Your first. I will be watching the second.';
  const n=list.filter(x=>x[1]===list[list.length-1][1]).length;
  if(n>1)return `You have now taken ${C[list[list.length-1][1]][0]} ${n} times. You are allowed to be attached. I find it funny.`;
  const judged=list.filter(x=>C[x[1]][8]!==null&&C[x[2]][8]!==null);
  if(!judged.length)return 'You favor roads that cannot be measured. How convenient for you.';
  const worse=judged.filter(x=>C[x[1]][8]<C[x[2]][8]).length/judged.length;
  if(worse>0.5)return 'You keep reaching for the worse card. Please, do not stop.';
  if(worse===0)return 'So sensible, every time. I may have to make the bad cards prettier.';
  return 'Careful one day and reckless the next. You are still deciding who you are. So am I.';
}
function showPicks(){
  const list=get('hist')||[];
  $('hist').innerHTML=list.length?`<p><i>\u201c${remark(list)}\u201d</i><br>The Dealer</p><ul class="picks">${list.slice().reverse().map(x=>`<li>${new Date(x[0]).toLocaleDateString()}: <b>${C[x[1]][0]}</b> over ${C[x[2]][0]}</li>`).join('')}</ul>`:'<p>No picks yet. I am waiting.</p>';
}
function today(){
  const d=get('day');
  if(d&&Date.now()-d.t<864e5){deal(d);choose(d.i,d.t)}else deal();
}
if(!get('hist')){const d=get('day');if(d)set('hist',[[d.t,d.p[d.i],d.p[1-d.i]]]);}
showPicks();life();today();
let only=-1;
function filter(){
  const q=$('q').value.trim().toLowerCase();let total=0;
  [...$('all').querySelectorAll('.grid')].forEach((grid,g)=>{
    let shown=0;
    [...grid.children].forEach((cell,k)=>{
      const c=C[G[g][1]+k],ok=(only<0||only===g)&&[c[0],c[1],c[6],c[7]].join(' ').toLowerCase().includes(q);
      cell.hidden=!ok;if(ok)shown++;
    });
    grid.hidden=grid.previousElementSibling.hidden=!shown;total+=shown;
  });
  $('count').textContent=total?`${total} of ${C.length} cards`:'No cards match. I have not made that one yet.';
}
$('groups').innerHTML=['All',...G.map(g=>g[0])].map((name,i)=>`<button class="chip" data-g="${i-1}" aria-pressed="${i===0}">${name}</button>`).join('');
$('groups').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;only=+b.dataset.g;[...$('groups').children].forEach(x=>x.setAttribute('aria-pressed',x===b));filter()};
$('q').oninput=filter;
filter();
setInterval(()=>{if(done&&Date.now()-since>=864e5)deal()},30000);
const N={
Yellow:'A listener who learns where the money comes from remembers it for 24 hours but cannot pass it on. Speaking, writing or typing it produces something ordinary instead, noticed only afterwards. Then the memory goes.',
Blue:'Natural blinks pay. People who can sneeze with their eyes open lose focus for the length of the sneeze.',
Black:'The scolding must be genuine. The holder cannot take or offer bribes, and must not provoke anyone.',
Gray:'With a 50% blackout chance on each payout, the holder averages two payouts before passing out.',
White:'On a losing shower, the loss replaces the reward. On average, the holder loses money.',
Crimson:'With 50 years of life left, the holder would last about two days.',
Teal:'Every 10 new good memories carry a one in three chance of the music starting. After that, every further 10 carry the same chance of advancing a stage. The music never stops, and the holder cannot pause it, avoid it or forget it. When a track ends before the next advance, it loops again and again until a decuplet of memories wins the one in three chance.',
Cyan:'The object proves its lesson by answering a question. It can learn only one thing. One new student per day.',
Navy:'At this rate, a childhood memory is lost every two dreams.',
Lime:'A curse lasts six months. While cursed, the card pays only $40 a week, and no new curse can start.',
Ebony:'Each yearly payment is 10% of the original loan. Reaching the cap takes 25 years.',
Violet:'The holder can never find out what the other choice would have led to.'};
const L={
Blue:['I wanted a fortune that arrives without being asked for. You will blink about fourteen thousand times today. You have never once counted. Now you will.','Every five hundredth blink, I take a sneeze as my share. I have watched one arrive during a proposal, one during a eulogy and one while threading a needle. I regret none of them. Those who can sneeze with their eyes open thought they had escaped me. They merely stare into nothing until it passes.','Do nothing. This is the entire strategy, and you will find it surprisingly difficult. The moment you think about blinking, you will blink strangely. Schedule delicate work just after a sneeze, when the next is furthest away.','A holder fluttered their eyelids for an entire evening. I left a card in their pocket: “Blink naturally.” The following night they fluttered again, more subtly, as though I might not notice. Their blinks paid nothing for a week. The sneezes continued.'],
Red:['Some people cannot wait. I made this one for them. It pays everything at once, and then it is finished with you. I am not.','The money is real and entirely yours. So is the news. For one year, everyone you know hears that you are rich. I do not tell them how much. I let them guess, and people guess generously.','Decide how you will say no before the first call. Then decide how you will say it to your mother. Spend slowly, since there is no second payment.','One holder moved abroad and told nobody the address. It was a fine plan. After their warning, they changed their name as well. Their relatives found them within the week and stayed for the month.'],
Green:['I wanted to hear money coming. I added the squeak first and the fortune second.','Holders tend to buy quieter shoes. This has never helped. The squeak does not live in the shoe. It does not live in the floor either, though one holder replaced theirs twice to make certain.','Walk outdoors, where no one minds. Parks are kind to you. Libraries, funerals and games of hide-and-seek are not. Learn which of your friends find it charming.','A holder strapped their legs to a machine and went to lunch. I sent the warning. They bought a second machine. For a week, their unpaid steps squeaked too.'],
Yellow:['People spend a third of their lives producing nothing. I found that wasteful, and also an opportunity.','While you sleep, you answer. Any question, truthfully. You remember none of it in the morning, so you must judge what happened by the face across the pillow.','Sleep alone, or beside someone who has no questions left. Lock the door. Do not nap on trains.','One holder played loud noise through the night so nobody could hear the answers. I warned them. When they tried again, their sleep paid nothing for a week, and they talked in the daytime instead.'],
Purple:['This is the only card that pays you simply for continuing. I am fond of the symmetry: the longer you stay, the longer I have something to watch.','Above one hundred beats a minute, those near you can hear it. They rarely mention it the first time. They look around for a drum. Then they look at you.','Keep calm. Take the stairs slowly. Never play cards for money, and think carefully before standing beside anyone you admire.','A holder kept their heart racing on purpose for the extra beats. I advised them to stop. They did not. The beats paid nothing for a week, but remained perfectly audible.'],
Orange:['Not every entertainment needs to be grand. A person, a locked door and an empty stretch of arm is enough for me.','Each paid visit, the paper is just out of reach. Not gone. I would never be so cruel as to remove it. It is exactly one finger further than you are.','Check before you sit. Check again, because it moves. Some holders carry their own, and discover that their pockets have become very deep.','A holder began stepping in and out of the bathroom a hundred times a day. A visit without business is not a visit, and pays nothing. I warned them. They persisted, and for a week their real visits paid nothing either.'],
Black:['Everyone is scolded eventually. I thought someone ought to be paid for it.','It pays for the genuine article: the raised voice that means it. Theatre earns nothing. Neither does a friend doing you a favor. I can tell the difference, even when you cannot.','There is none, which is the point. Live your life. When it goes badly, collect. You may not buy the anger, and you may not go looking for it.','A holder started arriving late on purpose. They received their one warning. They then forgot an anniversary, very deliberately. The next week of scoldings was entirely free of charge, and they were thorough ones.']};
const M={
Blue:['The first draft paid for every breath. It was dull. People breathe without drama, and nobody has ever tried to look natural while doing it. A blink is different. It is small, constant and private until you are told that it matters. I offered the card to a clerk who spent her days staring at ledgers. She laughed at the sum. By evening she was watching herself in a spoon, waiting to blink.','Holders pass through three seasons. In the first, they count. In the second, they grow rich and forget to count. In the third, the sneeze finds them somewhere important, and they remember me. I am partial to the third. No one around them understands why they look up at the ceiling afterwards and mutter. They cannot explain it, since only they know the card exists, and they have nobody to complain to but me. I do not answer.'],
Red:['I offer two cards to each person, and I watch which hand they reach for. The ones who reach for Red rarely ask what the other card does. One man took it before I had finished speaking. He wanted to settle a debt, buy a house and sleep. He managed the first two. I had not promised him the third.','The fortune behaves like any other money. It can be lost, stolen, invested or wasted, and I lift no finger either way. What I enjoy is the year of knowing. Cousins arrive. Old classmates develop sudden affections. A holder learns which people ask, which pretend they are not asking and which never mention it at all. The last group is very small. Several holders have told me it was worth more than the money. I did not promise them that either.'],
Green:['I first tried a bell. A bell is charming for one morning and unbearable by noon, and the holder simply stops walking. A squeak is better. It is too small to justify staying home and too loud to ignore. The first holder was a night watchman who prided himself on silence. He kept the post for nine more days.','Every holder develops a walk. Some glide, some shuffle, and one tiptoed for a month before learning that a tiptoe squeaks higher. Children adore them. Dogs follow them. Spouses learn to tell from the stairs who is coming home and in what mood. In old age many holders walk very slowly, and each squeak is long and thoughtful. It still pays the same. I have never discounted a tired step.'],
Yellow:['A woman told me she had no time to earn a living and no energy to spend one. I watched her for a week. She slept badly, worrying about money, so I arranged for her worry to become unnecessary. Then I added the talking, because a peaceful sleeper is nothing to watch.','The answers are true, but they are not always useful. A sleeper asked where the keys are will say exactly where they believe the keys are. Asked whether they like the soup, they will say what they could not say at dinner. Families learn this quickly. Some never ask a single question, out of kindness. Others keep a list beside the bed. I find both kinds of family worth watching, though one is considerably louder.'],
Purple:['I made this one after watching a man insist that he was perfectly calm. He was not. Nobody ever is when they say it. I wanted the whole room to know what I knew, and I wanted him paid for the trouble. He took it as a fine bargain, being, as he said again, a calm person.','Holders become students of their own hearts. They learn which hills to avoid, which songs to skip and which names should not be said at the table. Some arrange very quiet lives. I permit this, since a quiet life still beats about a hundred thousand times a day. But no one has managed to stay under one hundred forever. There is always a staircase, a near miss on the road, or a certain person coming through a door.'],
Orange:['I was asked, once, whether I considered anything beneath me. I invented this card that afternoon. The holder was a very dignified magistrate who had not been surprised by anything in thirty years. I am pleased to report that he has been surprised daily ever since.','Holders build elaborate defenses: hooks, shelves, spare rolls and long wooden tongs. Each works once or twice. Then the hook is a finger too high, or the tongs are in the other room. I do not move anything while you look. That would be crude. I simply wait until you are certain. Visitors to a holder\u2019s home often remark on how well stocked the bathroom is. The holder does not smile.'],
Black:['I noticed that a scolding is the one thing people give freely and nobody wishes to receive. It seemed a waste of effort on both sides. The first holder was an apprentice baker with a gift for burning bread. He became wealthy before he became competent.','This card changes how a holder hears anger. At first each raised voice sounds like coins, and they struggle not to look pleased, which earns them more. In time the money stops softening it. A holder with a full account still goes quiet when someone they love shouts and means it. I did not design that part. People brought it with them, and I have found it the most interesting part of all.']};
Object.keys(M).forEach(k=>M[k].forEach((t,i)=>L[k][i]+='</p><p>'+t));
const R2={
Gray:['Trial one. I wanted a gambler who could not leave the table, so I made the table out of their own body.','The first subject was a card sharp who trusted his luck. He blinked, was paid, blinked again and woke on the floor, delighted. He woke on the floor many more times that week.','Holders earn very little and lose a great many hours. The coin is fair. I checked it personally.','Most keep a diary to track the missing time. The entries are short, and several end mid-word.','Stay seated, stay home and keep soft things nearby. You cannot choose not to play.','A subject counted on blackouts to cure sleepless nights. After one warning, their blackouts continued and, for a week, paid nothing at all.'],
White:['Trial two. I wanted to see how long a person would accept bad odds for a pleasant surprise.','I chose the shower because people are hopeful there. The first subject won twice in a row and has been explaining that morning to himself ever since.','On average, every shower costs money. Holders know this. They shower anyway, and look at the tap for some time first.','A few give up and take baths, and are very smug about it. Some miss the game within the month.','Do not shower more than you must. Every attempt to win it back is one I enjoy.','A subject rigged a hose and called it a bath when it lost and a shower when it won. I warned them. They did it again, and for a week their showers paid nothing and lost as usual. I do not accept retrospective plumbing.'],
Pink:['Trial three. Money alone was teaching me nothing, so I attached a view.','The first subject asked whether the visions were real. I told her that was the experiment. She has not asked again.','The blessing is small and welcome. The visions arrive rarely at first, then less rarely. Some show Heaven. Some do not.','Holders begin each morning cheerfully and end it looking over their shoulder. After enough years, they simply set out a second chair.','Enjoy the quiet days. Write nothing down that you do not wish to reread.','A subject tried to stay awake to avoid the next vision. I warned her. When she tried again, the vision waited politely and came at breakfast, and that week’s payments did not.'],
Crimson:['Trial four. Someone always asks for more. I wished to learn how much more.','The first subject had prepared a speech about being careful. He did not finish it. He was, briefly, the richest man alive.','Nothing about this card is hidden. The number is printed for anyone to read, and still the hand reaches for it.','Those around the holder see sudden generosity and a great hurry. They do not know the reason, and the holder cannot make them understand in time.','I have no advice that would help. Offer the other card a second look.','A holder tried to bargain for the lost years. I gave the one warning. There was no occasion for a second.'],
Teal:['You remember the song your mother hummed. I wondered what you would pay to keep it, and what you would be paid to lose it.','The first holder was a piano tuner. He noticed the music before anyone. He said it was slightly flat. Later he stopped mentioning it. It had not stopped, and he had not forgotten it. He had simply run out of ways to complain.','You make a good memory and check the room for melody. There is none. You relax. That was the ninth.','After it starts, it does not stop. Every ten happy memories, there is a one in three chance that it moves further on. Until then, when the song ends, it simply begins again. And again. You will learn every crackle. Holders begin to flinch at birthdays. I see you deciding whether this afternoon was too nice.','Count carefully. You will want to stop counting, and later you will not be able to.','A holder had friends describe old days as new ones. Borrowed memories pay nothing. After the warning, the next real one went unpaid and still counted.'],
Gold:['People say they would give anything to be admired. I took one of them at her word.','The first holder was a singer. Her tenth admirer was a boy with flowers. She has them still. The flowers wilted.','You hear a kind word and your stomach turns. You are counting. You tell yourself you are not.','Holders grow rude on purpose, then lonely. The people who love them praise them anyway, because they do not know what the count is.','Stop being remarkable. You will find that this is harder around people who are fond of you.','A holder collected compliments from strangers to spare his friends. Arranged praise paid nothing after the warning, but still advanced the count.'],
Silver:['I watched someone do nothing and saw that the furniture was doing even less. That seemed unfair to you.','The first object to wake was a footstool. It asked what its duties were. The holder had no answer, and the footstool has been waiting in the doorway since.','Rest an hour and something opens eyes it does not have. It watches you be paid. It has not been.','Within a year the house is full of the unemployed. They are polite. That is what makes it unbearable. You will apologize to a kettle.','Give them tasks, names and somewhere to sit. Never discuss your income at home.','A holder rested in an empty field. The grass is alive already, so I woke his shoes, his buttons and his belt, after the warning.'],
Cyan:['You always wanted to be a good teacher. You never considered what a student does afterwards.','The first pupil was a teaspoon that learned the capital of France. It has mentioned Paris at every meal for eleven years.','You feel proud when it answers. Then it corrects your pronunciation. The pride does not last the afternoon.','Holders choose lessons with great care. It hardly matters. A lamp that knows one small fact can be insufferable about it until the holder dies.','Teach your quietest objects facts that rarely come up. Never teach anything with wheels.','A holder whispered the answer and had the object repeat it. Echoes are not learning. After the warning, his real pupils began repeating him at night.'],
Navy:['Dreams are wasted on the people who have them. I offered to take them off your hands.','The first holder sold a dream about flying. Then another. She could not say afterwards why the smell of oranges no longer meant anything.','You will not miss what goes. That is the difficulty. Someone will say “remember the red bicycle” and wait, smiling.','Holders start keeping albums and labels. They study their own childhoods like a stranger’s. Some are very good at pretending.','Write your memories down first. Then ask yourself whether reading them is the same. You already know.','A holder invented dreams. After the warning, the invented ones paid nothing and still took a memory. I am not particular about what you feed me.'],
Lime:['A dilemma is better with a calendar attached. Would you take a fortune each week if luck might leave you for half a year?','The first holder took it on a lucky day. She mentioned this often, later.','Payments arrive on schedule, curse or no curse. The cursed ones are very small. Missed buses, burnt toast and dropped keys arrive at full size.','Holders learn to plan for bad luck and are then unlucky in ways they did not plan for. You have checked your pocket twice while reading this.','Save during good months. Keep spares. Cross nothing important off until it is done.','A holder stayed in bed for six months to wait out a curse. After the warning, the bed collapsed, and then the floor beneath it, harmlessly and expensively.'],
Ivory:['Everyone says they would help if they could. I made it so you could, and priced the sincerity.','The first holder stopped a wedding cake from falling. He then lost his own dinner to the floor and considered it a fair trade. It stayed that way for some time.','Each rescue returns to you in equal measure. Prevent a missed train and you will miss one.','Holders begin choosing whom to save. They never say it aloud. You would choose too, and you have someone in mind.','Help when you would have helped for free. Then the money is only an apology.','A holder staged mishaps to prevent them. After the warning, the staged ones paid nothing, and the inconveniences arrived anyway.'],
Ebony:['I am not always generous. Sometimes I merely lend, which looks the same on the first day.','The first borrower bought a fine house. He was proud of the front door. He remembers it clearly, because he watched it being carried away.','The money arrives at once. The dates arrive every year. Nobody else can see why you dread them.','Holders who invest well sleep well enough. Holders who celebrate first become experts in furniture they no longer own.','Set aside the payments before buying anything. You were going to buy something first.','A holder gave his possessions to relatives to hide them. After the warning, I collected the relatives’ gratitude along with the goods.'],
Violet:['The finest dilemma has no answer sheet. I removed it.','The first holder chose between two cities. She is content, mostly. On certain evenings she says the name of the other one.','You are paid for deciding, and never told whether you decided well. No sign, no coincidence, no stranger with news.','Holders expect the money to quiet the question. It does the opposite, since each payment reminds them there was another door.','Choose as you would without pay. Then stop looking behind you, if you can.','A holder invented major decisions about breakfast. After the warning, his next true decision paid nothing and troubled him just as much.'],
Amber:['People are proud of recovering. I wondered whether they would sell what did the recovering.','The first holder climbed back from ruin through stubbornness. He was paid, and afterwards found that he gave up on jars.','Each comeback is rewarded and takes its tool with it: humor, patience, hope. You must find another for next time.','Holders grow rich and narrow. They know exactly what they used to be good at. You can name yours, and you do not want to spend it.','Lean on people, so that no single quality does all the lifting.','A holder failed on purpose to rise again. After the warning, the rise paid nothing, and I still took the quality.'],
Magenta:['I like long odds. I also like symmetry. One card for both.','The first holder found a ring he had lost as a child. A day later, a single hailstone broke his window, and nothing else on the street.','Something wonderful and unlikely happens. You are paid. Then you have one day to wonder what its opposite looks like.','Holders stop buying raffle tickets. Luck finds them anyway, and they receive good news with a very still face.','Enjoy the small wins. Spend the day after a large one somewhere quiet.','A holder bought thousands of tickets to force a win. Bought luck is arithmetic. It paid nothing after the warning, and the misfortune came regardless.']};
Object.entries(R2).forEach(([k,v])=>L[k]=[v[0]+'</p><p>'+v[1],v[2]+'</p><p>'+v[3],v[4],v[5]]);
L.Yellow[1]+='</p><p>Ask a sleeper where the money comes from, and they will tell you: “I got it from my magical Yellow credit card.” You will have one full day to enjoy knowing. Do try to tell someone. You will hear yourself say that we should get more eggs. I never tire of it.';
const slug=c=>c[0].toLowerCase();
const link=c=>`<a href="#${slug(c)}">${c[0]}: ${c[1]}</a>`;
/* the Dealer's page: [record, struck-out claim, his correction] */
const fix=(wrong,right)=>`<p><del>${wrong}</del></p><p class="fix"><b>Correction, in the Dealer’s hand:</b> ${right}</p>`;
function dealerPage(){
  $('wiki').hidden=false;$('home').hidden=true;
  $('wiki').style.setProperty('--tint','#2a2740');
  $('wiki').innerHTML=`<header class="bar"><a href="#home">← Main page</a></header>
  <h1>The Dealer</h1><p class="from">From Magical Card Wiki</p>
  <article>
  <p><i>This record was compiled by a third party. <del>Struck-out lines</del> are its mistakes. The marked notes beneath them were added by the Dealer. Nobody saw him do it.</i></p>
  <h2>Identity</h2>
  <p>The Dealer is a hooded figure of unknown origin. Witnesses agree on two hands and very little else.</p>
  ${fix('He has no face.','I have one. You were looking at the cards.')}
  <h2>The offer</h2>
  <p>He appears to a person once, holds out two cards and lets them keep one. Only the holder knows the card exists.</p>
  ${fix('He chooses people who are desperate.','I choose people who will be interesting. Desperation is merely common.')}
  <h2>The cards</h2>
  <p>He invented every card himself, each to entertain him in a different way.</p>
  ${fix('The golden statues are surely his favorite entertainment.','I have no favorite. A squeaking shoe is every bit as good as a statue.')}
  <h2>Rules</h2>
  <p>A holder may live with a card however they like. Trying to run it like a machine is abuse. The first abuse earns a warning, the only one a holder ever receives. After that, each punishment is greater than the last.</p>
  ${fix('A clever enough holder can outwit him.','Once. I enjoy it very much, once.')}
  <h2>Leaving</h2>
  <p>A card leaves its holder only through a natural death. It cannot be forced, sold or given back.</p>
  ${fix('He pities those who wish to return their cards.','I listen to them. It is not the same thing.')}
  <h2>Purpose</h2>
  <p>He does all of this for his own amusement.</p>
  ${fix('Perhaps one day he will grow bored and stop.','You are still reading. So am I.')}
  <footer class="cats">Category: Unverified</footer></article>`;
  scrollTo(0,0);
}
const hood=$('hood');if(hood)hood.onclick=()=>{location.hash='dealer'};
function route(){
  const h=location.hash.slice(1),n=C.findIndex(c=>slug(c)===h),c=C[n];
  if(h==='dealer'){dealerPage();return}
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
  ${L[c[0]]?'<p><i><a class="quiet" href="#dealer">Written by the Dealer.</a></i></p>':''}
  <details open id="smore"><summary><h2>See also</h2></summary><ul>${C.slice(g[1],g[2]).filter(x=>x!==c).map(x=>`<li>${link(x)}</li>`).join('')}<li><a href="#${slug(C[Math.random()*C.length|0])}">Random card</a></li></ul></details>
  <footer class="cats">Category: ${g[0]}</footer></article>`;
  $('wiki').querySelector('[data-s]').outerHTML='<button class="jump">See also</button>';
  $('wiki').querySelector('.jump').onclick=()=>{$('smore').open=true;$('smore').scrollIntoView()};
  if(c[0]==='Teal'){
    const hide=(el,line)=>{
      const b=document.createElement('button');
      b.className='secret';b.textContent='\u266a';b.setAttribute('aria-label','A faint note');
      b.onclick=()=>{b.textContent=line;b.classList.add('found')};
      el.append(' ',b);
    };
    const paras=$('wiki').querySelectorAll('article p');
    const lore=[...paras].find(p=>p.textContent.startsWith('After it starts'));
    if(lore)hide(lore,'\u201cA Caretaker of some sort sold me his entire album.\u201d');
    hide($('wiki').querySelector('.cats'),'\u201cSix hours, thirty minutes and thirty-one seconds. It\u2019s no more like that now.\u201d');
  }
  const x=$('wiki').querySelector('.notice button');if(x)x.onclick=()=>x.parentNode.remove();
  $('find').onchange=e=>{const q=e.target.value.toLowerCase();const x=q&&C.find(x=>(x[0]+': '+x[1]).toLowerCase().includes(q));if(x)location.hash=slug(x)};
  scrollTo(0,0);
}
addEventListener('hashchange',route);route();

/* income calculator: [fields as [label, default, max], math, note, one-time?] */
const K={
Blue:[[['Blinks per minute',15],['Waking hours a day',16,24]],(a,b)=>a*60*b*.2],
Red:[[],()=>400000,'Paid once. Everyone hears about it for a year.',1],
Green:[[['Steps a day',6000]],a=>a*.4],
Yellow:[[['Hours of sleep a night',8,24]],a=>a*40],
Purple:[[['Average heartbeats a minute',70]],a=>a*1440*.02],
Orange:[[['Bathroom visits a day',7]],a=>a*40],
Black:[[['Genuine scoldings a month',2]],a=>a*10000*12/365],
Gray:[[],()=>.62*2*24,'Rough average: two payouts, then an hour unconscious, all day long.'],
White:[[['Showers a day',1]],a=>a*(.4*1.24-.6*2.48),'An average. You lose money.'],
Pink:[[['Blinks a day',14400],['Steps a day',6000],['Heartbeats a day',100800]],(a,b,c)=>(a*.2+b*.4+c*.02)*.001,'0.1% of one day’s Blue, Green and Purple total.'],
Crimson:[[['Years of life you have left',50]],a=>a/.9999*3600*40000,'Expected total. You would last about one hour for each year.',1],
Teal:[[],()=>180*400,'Expected total: about 180 good memories before the last stage.',1],
Gold:[[['Genuine compliments a week',5]],a=>a*4000/7,'Count your admirers. Every tenth turns to gold.'],
Silver:[[['Idle hours a day',3,24]],a=>a*200,'Each payment wakes an object.'],
Cyan:[[['New students a week',7,7]],a=>a*800/7],
Navy:[[['Dreams retold a week',3]],a=>a*2000/7,'You lose one childhood memory for every two dreams.'],
Lime:[[],()=>(10*(40+40000)/2+26*40)/36/7,'A long-run average, with every weekly amount equally likely. You would be cursed about 72% of the time.'],
Ivory:[[['Misfortunes prevented a week',2]],a=>a*8000/7],
Ebony:[[],()=>800000-2000000,'The $800,000 loan minus $2,000,000 in repayments over 25 years.',1],
Violet:[[['Major life decisions a year',2]],a=>a*40000/365],
Amber:[[['Real comebacks a year',1]],a=>a*500000/365],
Magenta:[[['Lucky long shots a year',1]],a=>a*40000/365]};
const usd=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:Math.abs(v)<100?2:0});
function total(){
  const [fields,math,note,once]=K[$('calc').value];
  const v=math(...fields.map((f,i)=>Math.min(Math.max(+$('k'+i).value||0,0),f[2]??Infinity)));
  $('out').innerHTML=(once?`<b>${usd(v)}</b> in total`:`<b>${usd(v)}</b> a day<br><b>${usd(v*365)}</b> a year`)+(note?`<br><small>${note}</small>`:'');
}
function form(){
  $('fields').innerHTML=K[$('calc').value][0].map((f,i)=>`<label>${f[0]}<input id="k${i}" class="main" type="number" min="0" ${f[2]?`max="${f[2]}"`:''} value="${f[1]}"></label>`).join('');
  total();
}
$('calc').innerHTML=C.map(c=>`<option value="${c[0]}">${c[0]}: ${c[1]}</option>`).join('');
$('calc').value='Blue';
$('calc').onchange=form;$('fields').oninput=total;form();
