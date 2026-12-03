/* QUIZORA */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var QS=[
  {q:'周末突然多出一天假，你会？',a:[['宅家追剧','I'],['约朋友出门','E'],['安排一场短途旅行','E'],['做点一直想做的事','J']]},
  {q:'面对陌生环境，你的第一反应是？',a:[['观察再融入','I'],['主动搭话','E'],['找熟悉的人','I'],['直接探索','N']]},
  {q:'你更相信？',a:[['眼见为实','S'],['直觉灵感','N'],['数据和逻辑','T'],['个人感受','F']]},
  {q:'做决定时，你通常？',a:[['果断拍板','J'],['反复权衡','P'],['参考他人意见','F'],['随缘佛系','P']]},
  {q:'朋友眼中的你更像？',a:[['安静可靠','I'],['活力四射','E'],['脑洞清奇','N'],['温暖贴心','F']]},
  {q:'你理想的旅行方式是？',a:[['详尽计划','J'],['说走就走','P'],['深度慢游','S'],['打卡网红点','N']]},
  {q:'遇到挫折时你会？',a:[['自己消化','I'],['找人倾诉','E'],['分析问题','T'],['转移注意力','P']]},
  {q:'你更喜欢哪种氛围？',a:[['热闹聚会','E'],['独处时光','I'],['头脑风暴','N'],['温馨小聚','F']]}
];
var RESULTS={
  I:{badge:'🌙',title:'静谧探索者',sub:'INTROVERT · 内向型',desc:'你拥有丰沛的内心世界，善于深度思考。独处对你而言是充电而非孤独。你的洞察力和专注力是稀有的礼物。',traits:['深度思考','敏锐观察','内省','专注']},
  E:{badge:'☀️',title:'光芒连接者',sub:'EXTROVERT · 外向型',desc:'你在人群中获取能量，天生具有感染力。你能迅速建立连接，让身边的氛围因你而明亮。',traits:['热情','善沟通','行动力','感染力强']},
  N:{badge:'✨',title:'灵感梦想家',sub:'INTUITIVE · 直觉型',desc:'你总能看到事物背后的可能性。想象力是你的 superpower，你擅长把看似无关的点连成线。',traits:['创造力','想象力','好奇心','远见']},
  S:{badge:'🌿',title:'务实生活家',sub:'SENSING · 感觉型',desc:'你脚踏实地，注重真实体验。你对细节的敏感和务实的态度，让复杂的事变得清晰可控。',traits:['务实','细致','可靠','现实感']},
  T:{badge:'⚡',title:'理性决策者',sub:'THINKING · 思考型',desc:'你用逻辑穿透迷雾，决策果断清晰。客观公正的你，总能在混乱中找到最优解。',traits:['逻辑','客观','果断','分析力']},
  F:{badge:'💜',title:'共情守护者',sub:'FEELING · 情感型',desc:'你能感知他人的情绪，天生具有同理心。你重视和谐，是朋友们愿意依靠的温暖存在。',traits:['同理心','温暖','体贴','重视关系']},
  J:{badge:'🎯',title:'目标规划师',sub:'JUDGING · 判断型',desc:'你习惯规划、喜欢有序，把目标拆解成行动是你的强项。你的可靠让团队愿意追随。',traits:['有条理','自律','执行力','目标导向']},
  P:{badge:'🌊',title:'自由随行者',sub:'PERCEIVING · 感知型',desc:'你拥抱变化和不确定性，适应力极强。开放的心态让你总能发现意料之外的惊喜。',traits:['灵活','开放','适应力强','随性']}
};
var idx=0,score={I:0,E:0,N:0,S:0,T:0,F:0,J:0,P:0};
$('#start').addEventListener('click',function(){$('#intro').style.display='none';$('#quiz').style.display='block';show()});
$('#again').addEventListener('click',function(){idx=0;score={I:0,E:0,N:0,S:0,T:0,F:0,J:0,P:0};$('#result').style.display='none';$('#quiz').style.display='block';show()});
function show(){
  $('#bar').style.width=(idx/QS.length*100)+'%';
  $('#qnum').textContent='QUESTION '+(idx+1)+' / '+QS.length;
  $('#question').textContent=QS[idx].q;
  $('#answers').innerHTML=QS[idx].a.map(function(a,i){return '<div class="answer" data-i="'+i+'">'+a[0]+'</div>'}).join('');
  Array.prototype.forEach.call($('#answers').children,function(el){
    el.addEventListener('click',function(){score[QS[idx].a[+el.getAttribute('data-i')][1]]++;idx++;if(idx<QS.length)show();else finish()});
  });
}
function finish(){
  $('#quiz').style.display='none';
  var best='I',max=-1;Object.keys(score).forEach(function(k){if(score[k]>max){max=score[k];best=k}});
  var r=RESULTS[best];
  $('#badge').textContent=r.badge;$('#rTitle').textContent=r.title;
  $('#rSub').textContent=r.sub;$('#rDesc').textContent=r.desc;
  $('#traits').innerHTML=r.traits.map(function(t){return '<span class="trait">'+t+'</span>'}).join('');
  $('#result').style.display='block';
}
})();
