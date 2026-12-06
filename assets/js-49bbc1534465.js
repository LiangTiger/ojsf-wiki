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
(function(){
function affine(mode) {
  var ops=mode==='mul'?[[2,0,'乘 2'],[1,3,'加 3']]:[[1,3,'加 3'],[2,0,'乘 2']];
  var a=1,b=0,n=4,rows=[['标记：(1,0)\nx=4 → 4','这是身份标记，尚未对初值做操作。']];
  ops.forEach(function(t){
    a=t[0]*a; b=t[0]*b+t[1];
    rows.push(['标记：('+a+','+b+')\nx=4 → '+(a*n+b),'新操作“'+t[2]+'”作用到旧结果上。']);
  });
  return rows;
}
var treap=[
  ['中序：[1,3,3,7]','准备删除一份 3，尚未修改。'],
  ['<3：[1]\n≥3：[3,3,7]','先用严格小于切第一刀。'],
  ['<3：[1]\n=3：[3,3]\n>3：[7]','再在右段用 ≤3 切，节点 3 的 cnt=2。'],
  ['<3：[1]\n=3：[3]\n>3：[7]','只减 cnt，从 2 改成 1。'],
  ['合回：[1,3,7]','键序没有变化，只少了一份 3。']
];
document.querySelectorAll('.walkthrough:not(.new-walk)').forEach(function(box){
  var i=0,mode=box.querySelector('select');
  var prev=box.querySelector('.walk-back'),next=box.querySelector('.walk-next'),reset=box.querySelector('.walk-reset');
  function result(){return mode?affine(mode.value):treap;}
  function draw(){
    var rows=result();
    box.querySelector('.walk-state').textContent=rows[i][0];
    box.querySelector('.walk-feedback').textContent=rows[i][1];
    prev.disabled=reset.disabled=i===0;next.disabled=i===rows.length-1;
  }
  prev.onclick=function(){if(i>0)--i;draw();};
  next.onclick=function(){if(i<result().length-1)++i;draw();};
  reset.onclick=function(){i=0;draw();};
  if(mode) mode.onchange=function(){i=0;draw();};
  draw();
});
})();
(function(){
 const lessons={
 crt:{
    modes:[['match','相容：余 2 与余 4'],['clash','冲突：余 2 与余 3']],
    match:[
     ['x≡2 (mod 4)，x≡4 (mod 6)','先将第一式写成 x=2+4t。'],
     ['4t≡2 (mod 6)\ngcd(4,6)=2','右端 2 可整除。下一步除以 2 时，模数也要变。'],
     ['2t≡1 (mod 3)\nt≡2 (mod 3)','t 取 2 后回代，x 的间隔是 4×3。'],
     ['x≡10 (mod 12)\n最小非负解 10，周期 12','12 是最小公倍数，不是 4×6。']
    ],
    clash:[
     ['x≡2 (mod 4)，x≡3 (mod 6)','只改变第二个余数。先预测还能不能合并。'],
     ['4t≡1 (mod 6)\ngcd(4,6)=2','右端是奇数。看等式 4t+6y=1。'],
     ['无解','4t+6y 一定是偶数，不可能等于 1。']
    ]
 },
 sweep:{
    modes:[['area','矩形面积：两块重叠'],['touch','区间长度：端点相接']],
    area:[
     ['x=0：加入 A\n覆盖长度 2，累计面积 0','请先算从 0 到 1 的面积。'],
     ['x=1：先加 1×2\n加入 B 后覆盖长度 3，累计 2','[1,2) 条带用新的长度。'],
     ['x=2：先加 1×3\n移除 A 后覆盖长度 2，累计 5','剩下 B，最后还有一条带。'],
     ['x=3：先加 1×2\n移除 B 后覆盖长度 0，累计 7','已扫完整个并集。']
    ],
    touch:[
     ['区间 [1,3) 与 [3,5)\nx=1，活跃 1，累计长度 0','x=3 同时有一加一减。'],
     ['到 x=3，先累计 [1,3) 长 2\n同 x 合并事件：−1 和 +1，活跃仍为 1','同一点没有正宽度，不能把中间状态算进去。'],
     ['到 x=5，累计 [3,5) 长 2\n并集长 4，恰好一次覆盖长也为 4','相接不重叠。']
    ]
 }
 };
 document.querySelectorAll('.new-walk').forEach(function(box){
   const lesson=lessons[box.dataset.kind], pick=document.createElement('select'), label=document.createElement('label');
   label.textContent='演示案例 ';
   lesson.modes.forEach(function(m){const o=document.createElement('option');o.value=m[0];o.textContent=m[1];pick.appendChild(o);});
   label.appendChild(pick);box.insertBefore(label,box.querySelector('.walk-state'));
   const back=box.querySelector('.walk-back'),next=box.querySelector('.walk-next'),reset=box.querySelector('.walk-reset');
   let i=0;
   function draw(){
     const rows=lesson[pick.value];
     box.querySelector('.walk-state').textContent=rows[i][0];
     box.querySelector('.walk-feedback').textContent=rows[i][1];
     back.disabled=reset.disabled=i===0;
     next.disabled=i===rows.length-1;
   }
   back.onclick=function(){if(i)i--;draw();};
   next.onclick=function(){if(i<lesson[pick.value].length-1)i++;draw();};
   reset.onclick=function(){i=0;draw();};
   pick.onchange=function(){i=0;draw();};
   draw();
 });
})();
