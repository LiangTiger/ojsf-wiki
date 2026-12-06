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
  var frames={
    layer:[
      ['候选：(1,0)=0\n到站 2：两层都未知','从 (1,0) 出发。上下层表示已经用 0、1 张券。'],
      ['到站 2：未用券=4；已用券=0','经过价为 4 的边：付 4 或免费。这是两个状态，不抢同一格。'],
      ['终点：已用券层暂定 100','先弹 (2,1)：券用完，过下一段只能付 100。'],
      ['终点：未用券=104；已用券=4','再弹 (2,0)：尽管这里贵 4，但还能免费过价为 100 的边。'],
      ['最优：4；原来暂定的 100 已失效','同一个站点的不同层不能互相淘汰。']
    ],
    match:[
      ['右 1：空　右 2：空','左 1 可去右 1、右 2；左 2 只能去右 1。'],
      ['右 1：左 1　右 2：空','第一轮：左 1 先获得右 1。'],
      ['右 1：左 1　右 2：空','第二轮：左 2 试右 1，被占。先问左 1 能否换，不覆盖旧匹配。'],
      ['右 1：左 2　右 2：左 1','左 1 能换到空闲右 2；沿这条增广路同时更新，匹配数从 1 变为 2。']
    ]
  };
  document.querySelectorAll('.walkthrough').forEach(function(b) {
    var r=frames[b.dataset.kind],i=0;
    var prev=b.querySelector('.walk-back'),next=b.querySelector('.walk-next'),reset=b.querySelector('.walk-reset');
    function show() {
      b.querySelector('.walk-state').textContent=r[i][0];
      b.querySelector('.walk-feedback').textContent=r[i][1];
      prev.disabled=reset.disabled=i===0;next.disabled=i===r.length-1;
    }
    prev.onclick=function(){if(i>0)--i;show();};
    next.onclick=function(){if(i<r.length-1)++i;show();};
    reset.onclick=function(){i=0;show();};
    show();
  });
})();
