import { readFileSync, writeFileSync } from 'node:fs';

const dir = 'D:/艾/可解雇的丰裕联邦';
const annex = dir + '/分析-十二问';
const parts = [
  ['01-国家暴力与采用激励.md', '第一部分 · 国家暴力与采用激励（问 1、3、4）'],
  ['02-物理约束与过渡缓冲.md', '第二部分 · 物理约束与过渡缓冲（问 2、6）'],
  ['03-身份与隐私架构.md', '第三部分 · 身份与隐私架构（问 5）'],
  ['04-亲密关系与父亲线.md', '第四部分 · 亲密关系与父亲线（问 7、8）'],
  ['05-认知弧线与合法性.md', '第五部分 · 认知弧线与合法性（问 9、10、11）'],
  ['06-狂热与额外漏洞.md', '第六部分 · 狂热与额外漏洞（问 12＋额外扫描）'],
];

let out = readFileSync(annex + '/00-卷首.md', 'utf8').trim() + '\n\n---\n\n';
for (const [file, title] of parts) {
  let text = readFileSync(annex + '/' + file, 'utf8');
  const sep = text.indexOf('\n---\n');
  if (sep < 0) throw new Error('header separator not found in ' + file);
  text = text.slice(sep + 5).trim();
  out += '# ' + title + '\n\n' + text + '\n\n---\n\n';
}
out += readFileSync(annex + '/99-卷尾.md', 'utf8').trim() + '\n';
writeFileSync(dir + '/分析-十二问修订案.md', out, 'utf8');
console.log('written', out.length, 'chars');