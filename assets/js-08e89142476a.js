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
