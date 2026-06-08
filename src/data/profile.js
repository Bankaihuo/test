/**
 * 个人资料配置文件
 * 修改此文件即可更新整个网站的内容
 */

const profile = {
  // === 基本信息 ===
  name: '张三',
  title: '全栈开发工程师',
  tagline: '用代码创造美好的数字体验',
  avatar: '/avatar.svg',

  // === 关于我 ===
  about: `我是一名热爱技术的全栈开发工程师，拥有 5 年以上的 Web 开发经验。
专注于 React、Node.js 生态系统，热衷于构建高性能、优雅的 Web 应用。
我相信技术的力量可以让世界变得更美好，每一行代码都是一次创造的开始。

业余时间我喜欢参与开源项目、撰写技术博客，不断探索前沿技术。
工作之余，我也是一名摄影爱好者和咖啡发烧友。`,

  // === 技能 ===
  skills: [
    { name: 'React', level: 95, color: '#61dafb' },
    { name: 'TypeScript', level: 88, color: '#3178c6' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'Vue.js', level: 80, color: '#4fc08d' },
    { name: 'CSS/Sass', level: 90, color: '#cc6699' },
    { name: 'Python', level: 75, color: '#3776ab' },
    { name: 'Docker', level: 70, color: '#2496ed' },
    { name: 'MongoDB', level: 78, color: '#47a248' },
    { name: 'GraphQL', level: 72, color: '#e10098' },
    { name: 'Git', level: 92, color: '#f05032' },
    { name: 'Figma', level: 65, color: '#f24e1e' },
    { name: 'Next.js', level: 82, color: '#ffffff' },
  ],

  // === 联系方式 ===
  contact: {
    email: 'zhangsan@example.com',
    github: 'https://github.com/zhangsan',
    wechat: 'zhangsan_wx',
    location: '中国 · 北京',
  },

  // === 导航 ===
  navItems: [
    { label: '首页', href: '#hero' },
    { label: '关于', href: '#about' },
    { label: '技能', href: '#skills' },
    { label: '联系', href: '#contact' },
  ],
};

export default profile;
