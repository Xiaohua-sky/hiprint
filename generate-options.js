const fs = require('fs');
const path = require('path');
const code = fs.readFileSync('d:\\\\.Apache24\\\\htdocs\\\\vue-plugin-hiprint\\\\hiprint\\\\hiprint_unpacked\\\\9.js', 'utf-8');

let result = '/**\n * 源模块: 9.js\n * 功能描述: 属性面板配置项\n */\n\nimport { TableColumn } from "../table/table-column.js";\nimport { hinnn } from "../core/utils.js";\n\n';

// We can use a regex to match the ES5 class pattern
const classRegex = /var ([a-zA-Z_$0-9]+) = function \(\) \{\s+function t\(\) \{\s+this\.name = \"([^\"]+)\";\s+\}([\s\S]*?)return t;\n\}\(\);/g;

let match;
const classNames = [];

while ((match = classRegex.exec(code)) !== null) {
  const varName = match[1];
  const name = match[2];
  const methodsStr = match[3];
  
  const className = name.charAt(0).toUpperCase() + name.slice(1) + 'Option';
  classNames.push({ varName, className, name });
  
  result += `export class ${className} {\n  constructor() {\n    this.name = "${name}";\n  }\n`;
  
  // Extract methods
  const methodRegex = /t\.prototype\.([a-zA-Z0-9_$]+) = function \((.*?)\) \{([\s\S]*?)\n  \};/g;
  let methodMatch;
  while ((methodMatch = methodRegex.exec(methodsStr)) !== null) {
    const methodName = methodMatch[1];
    const args = methodMatch[2];
    const body = methodMatch[3];
    result += `  ${methodName}(${args}) {${body}\n  }\n`;
  }
  
  result += `}\n\n`;
}

// Write the factory class
result += `export class PrintElementOptionItems {\n`;
result += `  static init() {\n`;
result += `    if (!PrintElementOptionItems.printElementOptionItems) {\n`;
result += `      PrintElementOptionItems.printElementOptionItems = {};\n`;
result += `      PrintElementOptionItems._printElementOptionItems.forEach((item) => {\n`;
result += `        PrintElementOptionItems.printElementOptionItems[item.name] = item;\n`;
result += `      });\n`;
result += `    }\n`;
result += `  }\n\n`;
result += `  static registerItem(item) {\n`;
result += `    if (!item.name) { throw new Error("styleItem must have name"); }\n`;
result += `    PrintElementOptionItems.init();\n`;
result += `    PrintElementOptionItems.printElementOptionItems[item.name] = item;\n`;
result += `  }\n\n`;
result += `  static getItem(name) {\n`;
result += `    PrintElementOptionItems.init();\n`;
result += `    return PrintElementOptionItems.printElementOptionItems[name];\n`;
result += `  }\n\n`;
result += `}\n\n`;

result += `PrintElementOptionItems._printElementOptionItems = [\n`;
const instances = classNames.map(c => `  new ${c.className}()`).join(',\n');
result += instances + '\n];\n';

fs.mkdirSync('d:\\\\.Apache24\\\\htdocs\\\\vue-plugin-hiprint\\\\hiprint\\\\src\\\\options', { recursive: true });
fs.writeFileSync('d:\\\\.Apache24\\\\htdocs\\\\vue-plugin-hiprint\\\\hiprint\\\\src\\\\options\\\\option-items.js', result);
console.log('Successfully generated src/options/option-items.js with ' + classNames.length + ' classes.');
