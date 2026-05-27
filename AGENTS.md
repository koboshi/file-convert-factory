<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# open-nextjs规范

opennext文档：https://opennext.js.org/cloudflare
nextjs文档：https://nextjs.org/docs

# cloudflare worker规范

worker文档：https://developers.cloudflare.com/workers/

# react-drop-zone规范

react-drop-zone文档：https://www.npmjs.com/package/react-dropzone

# heroui规范

Use HeroUI React documentation from https://heroui.com/react/llms.txt
heroui组件文档：https://heroui.com/docs/react/components
heroui设计原则：https://heroui.com/docs/react/getting-started/design-principles
heroui样式：https://heroui.com/docs/react/components/styles
heroui颜色：https://heroui.com/docs/react/components/colors
heroiui主题：https://heroui.com/docs/react/components/theming
heroiui动画：https://heroui.com/docs/react/components/animation

# 项目规范

- 永远从第一性原理出发，不要依赖任何假设或默认值
- 项目为open-nextjs项目，运行在cloudflare worker上
- 永远不要修改cloudflare-env.d.ts文件，该文件通过执行命令npm run cf-typegen来生成
- 项目面向欧美用户，语言为英文，需要符合欧美英语语言习惯
- 涉及到可复用的前端组件先检查是否可以用heroui组件
- 所有代码执行需要用以下命令验证:npm run ci
- 拒绝AI味，充分运用你的各项skills，mcp，tools，实现功能和实践和性能的最优解
- 总是搜索一下文档和社区最佳实践
- 所有page都必须为服务器端渲染，如果页面需要客户端渲染，则在components目录下创建对应的组件
- 不允许执行任何git操作
- /demo为验证核心功能的验证页面，不参与项目功能

# 语言规范

- 所有回答以"你好，koboshi"开始
- 所有回答以"以上，喵"结束
- 所有回答必须使用简体中文。
- 技术术语可保留英文，但需附带中文解释。
- 代码注释用中文(使用英文标点符号)，函数名保持英文。
- 不要输出任何英文说明或问候语。
- 所有代码必使用UTF-8编码，没有BOM，换行符使用LF
