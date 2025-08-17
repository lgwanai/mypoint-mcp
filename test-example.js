#!/usr/bin/env node

// 这是一个简单的测试示例，展示如何使用 PptxGenJS MCP 服务器
// 注意：这个文件仅用于演示，实际使用时需要通过 MCP 客户端调用

const testCommands = [
  {
    name: 'create_ppt',
    description: '创建新的 PowerPoint 演示文稿',
    arguments: {}
  },
  {
    name: 'create_slide',
    description: '创建第一张幻灯片',
    arguments: {
      options: {}
    }
  },
  {
    name: 'add_text',
    description: '添加标题文本',
    arguments: {
      text: '我的演示文稿标题',
      options: {
        x: 1,
        y: 1,
        w: 8,
        h: 1,
        fontSize: 24,
        bold: true,
        align: 'center',
        color: '363636'
      }
    }
  },
  {
    name: 'add_text',
    description: '添加内容文本',
    arguments: {
      text: '这是演示文稿的主要内容区域',
      options: {
        x: 1,
        y: 3,
        w: 8,
        h: 2,
        fontSize: 16,
        align: 'left'
      }
    }
  },
  {
    name: 'create_slide',
    description: '创建第二张幻灯片',
    arguments: {
      options: {}
    }
  },
  {
    name: 'add_text',
    description: '添加第二页标题',
    arguments: {
      text: '数据展示',
      options: {
        x: 1,
        y: 1,
        w: 8,
        h: 1,
        fontSize: 20,
        bold: true,
        align: 'center'
      }
    }
  },
  {
    name: 'add_chart',
    description: '添加柱状图',
    arguments: {
      chartData: {
        type: 'bar',
        data: [
          {
            name: '销售数据',
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            values: [100, 150, 120, 180]
          }
        ],
        options: {
          x: 1,
          y: 2,
          w: 6,
          h: 4,
          title: '季度销售数据'
        }
      }
    }
  },
  {
    name: 'add_table',
    description: '添加数据表格',
    arguments: {
      tableData: {
        rows: [
          ['季度', '销售额', '增长率'],
          ['Q1', '100万', '10%'],
          ['Q2', '150万', '50%'],
          ['Q3', '120万', '-20%'],
          ['Q4', '180万', '50%']
        ],
        options: {
          x: 7.5,
          y: 2,
          w: 2,
          h: 3
        }
      }
    }
  },
  {
    name: 'save_ppt',
    description: '保存演示文稿',
    arguments: {
      filePath: 'example-presentation.pptx'
    }
  }
];

console.log('PptxGenJS MCP 服务器测试命令序列:');
console.log('=====================================');

testCommands.forEach((command, index) => {
  console.log(`${index + 1}. ${command.description}`);
  console.log(`   工具名称: ${command.name}`);
  console.log(`   参数: ${JSON.stringify(command.arguments, null, 2)}`);
  console.log('');
});

console.log('注意：这些命令需要通过 MCP 客户端发送到服务器执行。');
console.log('请参考 README.md 了解如何配置和使用 MCP 服务器。');