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
 const lesson = {
  cart: [
    ['栈（底→顶）：空','还没读数。先想第一个位置该进哪儿。'],
    ['栈：1\nl[1]=0；r[1]=0','读入 3，位置 1 暂为根。先预测读入 1 会弹掉谁。'],
    ['栈：2\nl[2]=1','读入 1：弹掉位置 1，它变成 2 的左儿子。'],
    ['栈：2,3\n右[2]=3','读入 4：未出栈，位置 3 暂挂在 2 的右边。读入 2 后，原来的右儿子会丢吗？'],
    ['栈：2,4\n左[2]=1；右[2]=4；左[4]=3','不丢。位置 3 弹出后由位置 4 接管；最后栈底 2 是根。']
  ],
  digit: [
    ['F(25) 尚未计数\n上界 25','先预测：首位填 0 后，下一位是否要与这个 0 比较？'],
    ['首位 0：01…09，共 9\n累计 9','0 是前导零，不参加比较；00 不计。现在猜首位填 1 后，末位的上界还会是 5 吗？'],
    ['首位 1：13…19，共 7\n累计 16','前缀已小于上界，所以末位可以取至 9。最后看仍贴着上界的前缀 2。'],
    ['首位 2：20、24、25，共 3\n累计 19','20 的末尾 0 是真的数字，要比较；2−0=2，合法。']
  ]
 };
 document.querySelectorAll('.new-walk').forEach(function(box) {
   const list=lesson[box.dataset.kind];
   const back=box.querySelector('.walk-back'), next=box.querySelector('.walk-next'), reset=box.querySelector('.walk-reset');
   let step=0;
   function draw(){
     box.querySelector('.walk-state').textContent=list[step][0];
     box.querySelector('.walk-feedback').textContent=list[step][1];
     back.disabled=reset.disabled=step===0;
     next.disabled=step===list.length-1;
   }
   back.onclick=function(){if(step>0) step--;draw();};
   next.onclick=function(){if(step<list.length-1) step++;draw();};
   reset.onclick=function(){step=0;draw();};
   draw();
 });
})();
