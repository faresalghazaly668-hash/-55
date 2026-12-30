/* شرح متحرك لطريقة الاستخدام. لو سجلت فيديو: حط رابط YouTube embed هنا */
(()=>{
const VIDEO='';
const S=[['👋','أهلًا بيك في صَدَاك','منصة تدريبك على الكلام قدام الناس.'],['🧠','ابدأ بالتقييم','من «التقييم» اتكلم أو اكتب، وهتعرف نقاط ضعفك.'],['🎯','اتدرّب','من «التدريب» اختار تمرين، ابدأ المؤقت، واضغط «أنهيت».'],['📷','الكاميرا','خلي وشك ظاهر والنور قدامك، وبص للعدسة في أول 5 ثوانٍ.'],['⚔️','الماتش','العب ضد المنافس الآلي، أو ادعُ صاحبك.'],['🏆','إنجازاتك','اجمع الشهادات والنقاط وتابع تقدمك.']];
const b=document.createElement('button');b.type='button';b.id='tourBtn';b.className='btn sm';b.textContent='▶ شرح الموقع';
b.onclick=()=>{
 const m=document.createElement('div');m.id='tour';let i=0,t;
 m.innerHTML=VIDEO?'<div class="card"><iframe allowfullscreen></iframe><button type="button" class="btn">إغلاق</button></div>':'<div class="card"><div class="ti"></div><h3></h3><p></p><div class="bar"></div><div class="ctl"><button type="button" class="btn">التالي</button><button type="button" class="btn ghost">إغلاق</button></div></div>';
 const q=s=>m.querySelector(s),close=()=>{clearTimeout(t);m.remove()};
 document.body.append(m);
 if(VIDEO){q('iframe').src=VIDEO;q('button').onclick=close;return}
 const show=()=>{clearTimeout(t);const[e,h,p]=S[i];q('.ti').textContent=e;q('h3').textContent=h;q('p').textContent=p;
  q('.bar').innerHTML=S.map((_,j)=>`<i class="${j<i?'done':j===i?'on':''}"></i>`).join('');
  t=setTimeout(next,6000)};
 const next=()=>{if(++i>=S.length)return close();show()};
 const[n,c]=m.querySelectorAll('button');n.onclick=next;c.onclick=close;show();
};
document.getElementById('view-home')?.prepend(b);
})();
