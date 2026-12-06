document.querySelectorAll('.quiz form').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    // 输入只在网页内判断，不发送或保存学生答案。
    var chosen = new FormData(form).get('answer');
    if (chosen === null) return;
    form.querySelector('.feedback').textContent =
      chosen === form.dataset.correct ? form.dataset.good : form.dataset.bad;
  });
});
document.querySelectorAll('.trace').forEach(function (trace) {
 var lines = ['..*','.**','***'], step = 0;
 var back=trace.querySelector('.back'), forward=trace.querySelector('.forward'), reset=trace.querySelector('.reset');
 function draw() {
  trace.querySelector('.trace-output').textContent = step ? lines.slice(0,step).join('\n') : '（还没有输出）';
  trace.querySelector('.trace-status').textContent = step ? ('刚完成第 '+step+' 行：'+(3-step)+' 个点、'+step+' 颗星，然后换行。'+(step===3?' 演示结束。':'')) : '准备执行第 1 行。';
  back.disabled = reset.disabled = step === 0;
  forward.disabled = step === lines.length;
 }
 back.onclick = function () { if (step > 0) step--; draw(); };
 forward.onclick = function () { if (step < lines.length) step++; draw(); };
 reset.onclick = function () { step = 0; draw(); };
 draw();
});

document.querySelectorAll('.copy-code').forEach(function (button) {
 var box=button.parentElement, code=box.querySelector('code'), status=box.querySelector('.copy-status');
 button.hidden=false;
 function selectCode(){
  var range=document.createRange(); range.selectNodeContents(code);
  var selection=window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
  status.textContent='已选中代码，请用复制命令。';
 }
 button.addEventListener('click', function () {
  if (navigator.clipboard && navigator.clipboard.writeText) {
   navigator.clipboard.writeText(code.textContent+'\n').then(function(){
    status.textContent='已复制。';
   },selectCode);
  } else selectCode();
 });
});

document.querySelectorAll('.sq-trace').forEach(function(box) {
 var rows=['起点：栈空，队列空。','加入 7：栈 [7]，队列 [7]。','加入 4：栈 [7,4]，队列 [7,4]。','取一个：栈顶取 4，剩 [7]；队首取 7，剩 [4]。','加入 9：栈 [7,9]，队列 [4,9]。','再取一个：栈顶取 9，剩 [7]；队首取 4，剩 [9]。'];
 var i=0, back=box.querySelector('.sq-back'), next=box.querySelector('.sq-next'), reset=box.querySelector('.sq-reset');
 function draw() { box.querySelector('.sq-state').textContent=rows[i]; back.disabled=reset.disabled=(i===0); next.disabled=(i===rows.length-1); }
 next.onclick=function(){if(i<rows.length-1) i++;draw()};
 back.onclick=function(){if(i>0) i--;draw()};
 reset.onclick=function(){i=0;draw()};
 draw();
});

document.querySelectorAll('.delta-trace').forEach(function(box){
 var delta=[[1,2,1,'(1,2) 加 1：开始覆盖右下区域。'],[3,2,-1,'(3,2) 减 1：从第 3 行起取消。'],[1,4,-1,'(1,4) 减 1：从第 4 列起取消。'],[3,4,1,'(3,4) 加 1：补回右下角的重复取消。']];
 var step=0, out=box.querySelector('.delta-matrix'), status=box.querySelector('.delta-state');
 var back=box.querySelector('.delta-back'), next=box.querySelector('.delta-next'), reset=box.querySelector('.delta-reset');
 function draw(){
  var matrix=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];
  out.setAttribute('aria-label',step===5?'还原后的原矩阵':'差分表');
  for(var j=0;j<Math.min(step,delta.length);j++){var e=delta[j];matrix[e[0]-1][e[1]-1]+=e[2];}
  if(step===5){
   for(var r=0;r<3;r++) for(var c=0;c<4;c++) matrix[r][c]+=(r?matrix[r-1][c]:0)+(c?matrix[r][c-1]:0)-(r&&c?matrix[r-1][c-1]:0);
   status.textContent='二维前缀恢复后，只输出原来的两行三列。';
   matrix=matrix.slice(0,2).map(function(row){return row.slice(0,3);});
  } else status.textContent=step===0?'初始四角都还没写。':delta[step-1][3];
  out.textContent=matrix.map(function(row){return row.join(' ');}).join('\n');
  back.disabled=reset.disabled=step===0;
  next.disabled=step===5;
 }
 next.onclick=function(){if(step<5)step++;draw();};
 back.onclick=function(){if(step>0)step--;draw();};
 reset.onclick=function(){step=0;draw();};
 draw();
});

document.querySelectorAll('.bag-trace').forEach(function(box) {
 var mode=box.querySelector('.bag-mode'), step=0, back=box.querySelector('.bag-back'), next=box.querySelector('.bag-next'), reset=box.querySelector('.bag-reset');
 var row=box.querySelector('.bag-row'), state=box.querySelector('.bag-state');
 function draw(){
  var infinite=mode.value==='many', visits=infinite?[2,3,4,5,6]:[6,5,4,3,2];
  var f=[0,0,0,0,0,0,0], seen=[false,false,false,false,false,false,false];
  var info='本轮尚未更新。';
  for(var i=0;i<step;i++){
   var c=visits[i], old=f[c-2], newRow=seen[c-2];
   f[c]=Math.max(f[c],old+3); seen[c]=true;
   info='更新容量 '+c+'：读容量 '+(c-2)+' 的值 '+old+'（'+(newRow?'本轮已改':'上一轮')+'），写入 '+f[c]+'。';
  }
  row.textContent='容量：0 1 2 3 4 5 6\n价值：'+f.join(' ');
  state.textContent=info+(step===5?' 完成，容量 6 的答案是 '+f[6]+'。':'');
  back.disabled=reset.disabled=step===0; next.disabled=step===5;
 }
 back.onclick=function(){if(step>0)step--;draw();}; next.onclick=function(){if(step<5)step++;draw();};
 reset.onclick=function(){step=0;draw();}; mode.onchange=function(){step=0;draw();};
 draw();
});
(function () {
function floydFrames() {
  var d=[[0,7,12],[7,0,3],[12,3,0]], frames=[];
  function row(note) { frames.push([d.map(function(r){return r.join('  ');}).join('\n'),note]); }
  row('第 0 轮：只允许直达。d[1][3]=12。');
  for(var k=0;k<d.length;++k) {
    var changes=[];
    for(var u=0;u<d.length;++u)for(var v=0;v<d.length;++v) {
      var cand=d[u][k]+d[k][v];
      if(cand<d[u][v]) {
        changes.push('d['+(u+1)+']['+(v+1)+'] '+d[u][v]+' → '+cand);
        d[u][v]=cand;
      }
    }
    row('第 '+(k+1)+' 轮：'+(changes.length?changes.join('；'):'没有变动')+'。');
  }
  return frames;
}
function dijkstraFrames() {
  var g=[[],[[2,10],[3,2]],[[4,0]],[[2,1],[4,6]],[]];
  var d=[Infinity,0,Infinity,Infinity,Infinity], q=[[0,1]], frames=[];
  var cmp=function(a,b){return (a[0]-b[0])||(a[1]-b[1]);};
  function row(note) {
    frames.push(['暂定距离：'+d.slice(1).map(function(x){return isFinite(x)?x:'∞';}).join('  ')+
    '\n待弹候选：'+(q.slice().sort(cmp).map(function(x){return '('+x.join(',')+')';}).join('、')||'空'),note]);
  }
  row('起点 1 距离为 0；堆键为 (距离,点)。');
  while(q.length) {
    q.sort(cmp);
    var x=q.shift(),u=x[1];
    if(x[0]!==d[u]) { row('弹出 ('+x.join(',')+')：过期，dist['+u+'] 已经是 '+d[u]+'。'); continue; }
    var changes=[];
    g[u].forEach(function(e){
      var v=e[0], cand=d[u]+e[1];
      if(cand<d[v]) { d[v]=cand; q.push([cand,v]); changes.push('dist['+v+']='+cand); }
    });
    row('弹出 ('+x.join(',')+')：标签有效；'+(changes.join('、')||'没有新的更新')+'。');
  }
  return frames;
}
document.querySelectorAll('.walkthrough').forEach(function(box) {
  var i=0,rows=box.dataset.kind==='floyd'?floydFrames():dijkstraFrames();
  var field=box.querySelector('.walk-state'), feedback=box.querySelector('.walk-feedback');
  var prev=box.querySelector('.walk-back'), next=box.querySelector('.walk-next'), reset=box.querySelector('.walk-reset');
  function draw() {
    field.textContent=rows[i][0]; feedback.textContent=rows[i][1];
    prev.disabled=reset.disabled=i===0; next.disabled=i===rows.length-1;
  }
  prev.onclick=function(){if(i>0)--i;draw();};
  next.onclick=function(){if(i<rows.length-1)++i;draw();};
  reset.onclick=function(){i=0;draw();};
  draw();
});
})();
