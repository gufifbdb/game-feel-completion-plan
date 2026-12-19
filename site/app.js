const catalog=JSON.parse(document.getElementById("catalog-data").textContent);
const entries=catalog.entries;
const tabs=[...document.querySelectorAll(".tab")];
const ds5Kinds=document.getElementById("ds5-kinds");
const ds5KindTabs=[...document.querySelectorAll(".subtab")];
const cards=document.getElementById("cards");
const search=document.getElementById("search");
const empty=document.getElementById("empty");
const sectionCount=document.getElementById("section-count");
const clearButton=document.getElementById("clear");
const clearSearch=document.getElementById("clear-search");
let section="all",query="",ds5Kind="all";
function esc(value){return String(value??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll(String.fromCharCode(34),"&quot;").replaceAll(String.fromCharCode(39),"&#39;")}
function safeUrl(value){try{const parsed=new URL(value);const host=parsed.hostname.toLowerCase();const allowed=["nexusmods.com","github.com","gitee.com","bilibili.com","xiaoheihe.cn","heybox.com","steamcommunity.com"].some(domain=>host===domain||host.endsWith("."+domain));return ["https:","http:"].includes(parsed.protocol)&&allowed&&!parsed.username&&!parsed.password?parsed.href:""}catch{return ""}}
function normalize(value){return String(value??"").normalize("NFKC").toLocaleLowerCase().replace(/[\p{P}\p{S}\s_]+/gu,"")}
function tokenize(value){return String(value??"").normalize("NFKC").trim().split(/[\s,，、/|;；:：()[\]{}"“”‘’\u0027\-–—_.]+/u).map(normalize).filter(Boolean)}
function oneEditAway(a,b){const x=Array.from(a),y=Array.from(b);if(Math.abs(x.length-y.length)>1)return false;let i=0,j=0,edits=0;while(i<x.length&&j<y.length){if(x[i]===y[j]){i++;j++;continue}if(++edits>1)return false;if(x.length===y.length){i++;j++}else if(x.length>y.length)i++;else j++}if(i<x.length||j<y.length)edits++;return edits<=1}
function nearContains(token,corpus){const needle=Array.from(token),text=Array.from(corpus);if(needle.length<5)return false;for(let size=Math.max(needle.length-1,1);size<=needle.length+1;size++){for(let start=0;start+size<=text.length;start++){if(oneEditAway(needle.join(""),text.slice(start,start+size).join("")))return true}}return false}
function matchesQuery(entry){const corpus=normalize([entry.game,entry.gameAliases||[],entry.title,entry.author,entry.links||[]].flat().join(" "));return tokenize(query).every(token=>corpus.includes(token)||nearContains(token,corpus))}
function featureBadges(entry){const features=[["adaptiveTriggers","自适应扳机"],["haptics","触觉反馈"]].map(([key,label])=>{if(entry.features?.[key]!=="supported")return "";const limited=entry.evidence?.[key]?.status==="limited-native";return `<span class="tag">${label}${limited?"（有限原生支持）":""}</span>`}).join("");return features?`<div class="badges">${features}</div>`:""}
function sourceLinks(entry){return (entry.links||[]).map(safeUrl).filter(Boolean).map(url=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(url)}</a>`).join("")}
function render(){const matches=entry=>(!query.trim()||matchesQuery(entry));const kindMatches=entry=>section!=="ds5"||ds5Kind==="all"||(ds5Kind==="native"?entry.kind==="native":entry.kind!=="native");const sectionShown=entries.filter(entry=>(section==="all"||entry.section===section)&&matches(entry));const visible=sectionShown.filter(kindMatches);visible.sort((a,b)=>{const aZh=/[\u3400-\u9fff]/u.test(a.game),bZh=/[\u3400-\u9fff]/u.test(b.game);if(aZh!==bZh)return aZh?-1:1;const collator=new Intl.Collator(aZh?"zh-CN":"en",{sensitivity:"base",numeric:true});return collator.compare(a.game,b.game)||a.id.localeCompare(b.id)});const native=visible.filter(entry=>entry.section==="ds5"&&entry.kind==="native");const other=visible.filter(entry=>!(entry.section==="ds5"&&entry.kind==="native"));const shown=visible;document.getElementById("total").textContent=String(entries.length);sectionCount.textContent=`${shown.length} 条结果`;ds5Kinds.hidden=section!=="ds5";document.getElementById("updated").textContent=`资料更新：${catalog.lastUpdated}`;clearSearch.hidden=!query;const activeTab=tabs.find(tab=>tab.dataset.section===section);cards.setAttribute("aria-labelledby",activeTab.id);cards.hidden=shown.length===0;empty.hidden=shown.length>0;ds5KindTabs.forEach(tab=>{const active=section==="ds5"&&ds5Kind===tab.dataset.kind;tab.classList.toggle("active",active);tab.setAttribute("aria-pressed",String(active))});cards.innerHTML=shown.map(entry=>entry.section==="ds5"&&entry.kind==="native"?`<article class="card native"><div class="card-body"><h2 class="native-game">${esc(entry.game)}</h2>${featureBadges(entry)}</div></article>`:`<article class="card"><div class="card-body"><h2 class="game-title">${esc(entry.game)}</h2><p class="mod-title">MOD：${esc(entry.title)}</p><p class="author">作者：${esc(entry.author)}</p>${entry.section==="ds5"?featureBadges(entry):""}<div class="sources" aria-label="原链接">${sourceLinks(entry)}</div></div></article>`).join("")}
tabs.forEach(tab=>tab.addEventListener("click",()=>{section=tab.dataset.section;tabs.forEach(item=>{const active=item===tab;item.classList.toggle("active",active);item.setAttribute("aria-selected",String(active));item.tabIndex=active?0:-1});render()}));
ds5KindTabs.forEach(tab=>tab.addEventListener("click",()=>{ds5Kind=tab.dataset.kind;render()}));
tabs.forEach((tab,index)=>tab.addEventListener("keydown",event=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?tabs.length-1:(index+(event.key==="ArrowRight"?1:tabs.length-1))%tabs.length;tabs[next].focus();tabs[next].click()}));
search.addEventListener("input",()=>{query=search.value;render()});
clearSearch.addEventListener("click",()=>{query="";search.value="";render();search.focus()});
clearButton.addEventListener("click",()=>{query="";search.value="";render();search.focus()});
search.addEventListener("keydown",event=>{if(event.key==="Escape"&&query){query="";search.value="";render()}});
render();
