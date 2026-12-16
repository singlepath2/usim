/* 셀프개통소 클릭 측정 (GA4 G-5M16YB8431) */
(function(){var G="G-5M16YB8431";function q(k,v){try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}}
function ga(en,ex){try{var n=Date.now(),s=Math.floor(n/1e3),c=q("sg_cid"),fv=0,ss=0;if(!c){c=Math.floor(Math.random()*2e9)+"."+s;q("sg_cid",c);fv=1}
var sid=q("sg_sid"),la=+q("sg_la")||0,sct=+q("sg_sct")||0;if(!sid||n-la>18e5){sid=""+s;sct++;ss=1;q("sg_sid",sid);q("sg_sct",""+sct)}q("sg_la",""+n);
var e=encodeURIComponent,u="https://www.google-analytics.com/g/collect?v=2&tid="+G+"&cid="+e(c)+"&sid="+sid+"&sct="+sct+"&seg=1&_p="+Math.floor(Math.random()*1e9)+"&ul="+e((navigator.language||"").toLowerCase())+"&sr="+screen.width+"x"+screen.height+"&en="+e(en)+"&dl="+e(location.href)+"&dt="+e(document.title)+(document.referrer?"&dr="+e(document.referrer):"")+(fv?"&_fv=1":"")+(ss?"&_ss=1&_nsi=1":"")+(/[?&]test=1/.test(location.search)?"&ep.test=1":"")+(ex||"");
if(navigator.sendBeacon&&navigator.sendBeacon(u))return;var i=new Image();i.src=u}catch(x){}}
function k(h){if(!h)return"";if(/pf\.kakao\.com/.test(h))return"kakao";if(/^tel:/.test(h))return"tel";if(/\/open\/kt\/face_auth/.test(h))return"kt";if(/\/open\/lg\/face_auth/.test(h))return"lg";if(/n-telecom\.co\.kr\/gs2026/.test(h))return"gs";return""}
ga("page_view");
document.addEventListener("click",function(ev){var a=ev.target&&ev.target.closest?ev.target.closest("a[href]"):null;if(!a)return;var d=k(a.getAttribute("href"));if(d)ga("go_hp_"+d,"&ep.src=hp&ep.dest="+d+"&ep.page="+encodeURIComponent(location.pathname))},true)})();
