(function(){
var mb=document.getElementById('mb'),nv=document.getElementById('nav');
mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nv.addEventListener('click',function(e){if(e.target.tagName==='A'){nv.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
var D={A:['84㎡ A','약 84.99㎡','419세대','images/plans/84A.jpg'],B:['84㎡ B','약 84.97㎡','153세대','images/plans/84B.jpg']};
var plan=document.getElementById('plan');
function showPlan(d){
  var img=new Image();
  img.alt=d[0]+' 평면도';
  img.onload=function(){plan.textContent='';plan.appendChild(img)};
  img.onerror=function(){plan.textContent=d[0]+' 평면도 이미지 자리 (images/plans 폴더에 '+d[3].split('/').pop()+' 를 넣으면 표시됩니다)'};
  img.src=d[3];
}
showPlan(D.A);
var tabs=document.querySelectorAll('.tabs button');
tabs.forEach(function(b){b.addEventListener('click',function(){
tabs.forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});
var d=D[b.dataset.t];
showPlan(d);
document.getElementById('tname').textContent=d[0];
document.getElementById('tarea').textContent=d[1];
document.getElementById('tcnt').textContent=d[2];
})});
var msg=document.getElementById('msg');
document.getElementById('f').addEventListener('submit',function(e){
e.preventDefault();
var t='[포에듀 관심고객 등록]\n이름: '+document.getElementById('n').value.trim()+'\n연락처: '+document.getElementById('p').value.trim()+'\n관심 타입: '+document.getElementById('t').value;
msg.value=t;
document.getElementById('smsA').href='sms:01096294100?&body='+encodeURIComponent(t);
var ok=document.getElementById('ok');ok.hidden=false;ok.scrollIntoView({block:'center'});
});
document.getElementById('cp').addEventListener('click',function(){
msg.select();
try{navigator.clipboard.writeText(msg.value);}catch(x){try{document.execCommand('copy')}catch(y){}}
this.textContent='복사되었습니다';
});
})();
