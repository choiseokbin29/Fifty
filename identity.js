(()=>{
'use strict';
const el=id=>document.getElementById(id);
let records=[],scenes=[],chapters=[],selected=null;
const json=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path);return r.json()};
const ready=Promise.all([json('identity-data.json'),json('fifty-data.json?v=revision28-v3'),json('episode-identities.json')]).then(([a,b,c])=>{records=a;scenes=b;chapters=c});
function readEpisode(ep){el('chapters').querySelector(`[data-episode="${ep}"]`)?.click()}
function currentEpisode(){return Number(el('chapters').querySelector('[aria-current]')?.dataset.episode||0)}
function sceneFigure(ep){const s=scenes.find(x=>x.episode===ep);if(!s)return null;const f=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption'),strong=document.createElement('strong');img.src=s.image;img.alt=s.scene;strong.textContent=`제${ep}화 · ${s.chapterTitle}`;cap.append(strong,document.createTextNode(s.scene));f.append(img,cap);return f}
async function open(id,ep=null){
 try{
 await ready;const d=records.find(x=>x.id===id);if(!d)return;selected={...d,readEpisode:ep||d.episode};
 el('identity-detail-category').textContent=d.category;el('identity-detail-title').textContent=d.title;el('identity-detail-lead').textContent=d.prefix||d.lead;el('identity-detail-body').textContent=d.body;
 const chapter=chapters.find(x=>x.episode===ep);
 el('identity-scene-comment').textContent=chapter?`제${ep}화 해설 · ${chapter.comment}`:d.comment;
 el('identity-scenes').replaceChildren();
 const eps=ep?[ep,...[d.episode,d.secondary].filter(n=>n!==ep).slice(0,1)]:[d.episode,d.secondary];
 eps.forEach(n=>{const f=sceneFigure(n);if(f)el('identity-scenes').append(f)});
 el('identity-onbi').hidden=id!==2&&id!==7;el('identity-read').textContent=`제${selected.readEpisode}화 읽기`;
 el('identity-dialog').showModal();el('identity-dialog').scrollTop=0;
 }catch{const b=document.querySelector(`[data-identity="${id}"] .identity-more`);if(b)b.textContent='자료를 불러오지 못했습니다. 다시 눌러 주세요.'}
}
function themeButton(id,ep,primary=false){const d=records.find(x=>x.id===id),b=document.createElement('button');b.type='button';b.className='chapter-identity-tag'+(primary?' primary':'');b.textContent=(primary?'중심 주제 · ':'')+d.title;b.onclick=()=>open(id,ep);return b}
function renderChapter(){
 if(el('body').dataset.contentType==='preview'){el('chapter-identities')?.remove();return;}
 const ep=currentEpisode(),d=chapters.find(x=>x.episode===ep);if(!d){el('chapter-identities')?.remove();return;}
 let section=el('chapter-identities');if(!section){section=document.createElement('section');section.id='chapter-identities';section.setAttribute('aria-labelledby','chapter-identity-heading');el('body').after(section)}
 section.replaceChildren();section.dataset.episode=ep;
 const eyebrow=document.createElement('div');eyebrow.className='eyebrow';eyebrow.textContent=`제${ep}화 · 세계관과 정체성`;
 const h=document.createElement('h3');h.id='chapter-identity-heading';h.textContent=d.sceneTitle;
 const tags=document.createElement('div');tags.className='chapter-identity-tags';d.identities.forEach((id,i)=>tags.append(themeButton(id,ep,i===0)));
 const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='이 회차의 장면과 해설 펼치기';details.append(summary);
 const content=document.createElement('div');content.className='chapter-identity-content';const f=sceneFigure(ep);if(f)content.append(f);
 const text=document.createElement('div'),p=document.createElement('p');p.textContent=d.comment;text.append(p);
 const lead=document.createElement('p');lead.className='chapter-identity-lead';lead.textContent=records.find(x=>x.id===d.identities[0]).lead;text.append(lead);
 const source=document.createElement('p');source.className='chapter-identity-source';source.textContent='수록 본문과 대표 삽화를 바탕으로 한 작품 해설입니다.'+' 상세 도감에는 후반부 내용이 포함됩니다.';text.append(source);content.append(text);details.append(content);
 const actions=document.createElement('div');actions.className='chapter-identity-actions';actions.append(themeButton(7,ep));const gallery=document.createElement('button');gallery.type='button';gallery.textContent='이 회차 피프티 전시실';gallery.onclick=()=>el('open-fifty-lab').click();actions.append(gallery);
 section.append(eyebrow,h,tags,details,actions);
}
document.querySelectorAll('[data-identity]').forEach(b=>b.onclick=()=>open(+b.dataset.identity));
el('identity-close').onclick=()=>el('identity-dialog').close();
el('identity-read').onclick=()=>{el('identity-dialog').close();readEpisode(selected.readEpisode)};
el('identity-gallery').onclick=()=>{el('identity-dialog').close();readEpisode(selected.readEpisode);el('open-fifty-lab').click()};
el('identity-onbi').onclick=()=>{el('identity-dialog').close();readEpisode(selected.readEpisode);el('open-onbi-lab').click()};
ready.then(()=>{new MutationObserver(renderChapter).observe(el('title'),{childList:true});renderChapter()}).catch(()=>{const p=document.createElement('p');p.className='note';p.textContent='회차별 세계관 해설을 불러오지 못했습니다. 새로고침해 주세요.';el('body').after(p)});
})();
