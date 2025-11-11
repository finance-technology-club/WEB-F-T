/**
 * Comprehensive mock data for Finance & Technology Club
 * Including: chart data, ticker feeds, projects, events, team, domains, resources
 */

// ============= CHART DATA =============

/**
 * Mock HFT candlestick data
 */
export const candlestickData = Array.from({ length: 50 }, (_, i) => {
  const basePrice = 100 + Math.random() * 20;
  const open = basePrice + (Math.random() - 0.5) * 5;
  const close = open + (Math.random() - 0.5) * 8;
  const high = Math.max(open, close) + Math.random() * 3;
  const low = Math.min(open, close) - Math.random() * 3;
  
  return {
    time: `${9 + Math.floor(i / 12)}:${(i % 12) * 5}`,
    open: parseFloat(open.toFixed(2)),
    high: parseFloat(high.toFixed(2)),
    low: parseFloat(low.toFixed(2)),
    close: parseFloat(close.toFixed(2)),
    volume: Math.floor(Math.random() * 1000000),
  };
});

/**
 * Price chart data for line/area charts
 */
export const priceData = Array.from({ length: 30 }, (_, i) => ({
  time: `${i}d`,
  price: 100 + Math.sin(i / 5) * 20 + Math.random() * 10,
  volume: Math.floor(Math.random() * 5000000),
}));

/**
 * Portfolio performance data
 */
export const portfolioData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  returns: (Math.random() - 0.4) * 15,
  benchmark: (Math.random() - 0.45) * 12,
  sharpe: (Math.random() * 2 + 1).toFixed(2),
}));

/**
 * Quant strategy backtest results
 */
export const backtestData = {
  totalReturn: 156.8,
  annualizedReturn: 23.4,
  sharpeRatio: 1.92,
  maxDrawdown: -12.5,
  winRate: 64.2,
  avgWin: 2.8,
  avgLoss: -1.4,
  profitFactor: 2.1,
};

// ============= TICKER DATA =============

/**
 * Live ticker feed for homepage
 */
export const tickerData = [
  { symbol: 'BTC', price: 67234.56, change: 2.34 },
  { symbol: 'ETH', price: 3456.78, change: -1.23 },
  { symbol: 'SPX', price: 4567.89, change: 0.56 },
  { symbol: 'TSLA', price: 234.56, change: 3.45 },
  { symbol: 'AAPL', price: 178.23, change: 1.12 },
  { symbol: 'NVDA', price: 487.32, change: 5.67 },
  { symbol: 'MSFT', price: 378.45, change: 0.89 },
  { symbol: 'GOOGL', price: 142.67, change: -0.45 },
  { symbol: 'META', price: 478.90, change: 2.12 },
  { symbol: 'AMZN', price: 178.45, change: 1.67 },
];

/**
 * Floating stats for hero section
 */
export const floatingStats = [
  { label: 'Active Members', value: '500+', icon: 'Users' },
  { label: 'Projects Completed', value: '50+', icon: 'Briefcase' },
  { label: 'Events Hosted', value: '75+', icon: 'Calendar' },
  { label: 'Industry Partners', value: '20+', icon: 'Building' },
];

// ============= DOMAINS DATA =============

export const domains = [
  {
    id: 'hft',
    title: 'High-Frequency Trading',
    slug: 'high-frequency-trading',
    description: 'Master ultra-low latency trading systems, market microstructure, and algorithmic execution strategies',
    icon: 'Zap',
    color: 'neon-green',
    topics: [
      'Low-latency systems',
      'Market making',
      'Arbitrage strategies',
      'Order book dynamics',
      'FPGA & Hardware acceleration',
    ],
    tools: ['C++', 'Python', 'Rust', 'FIX Protocol', 'FPGA'],
  },
  {
    id: 'quant',
    title: 'Quantitative Research',
    slug: 'quantitative-research',
    description: 'Develop statistical models, factor research, and systematic trading strategies using advanced mathematics',
    icon: 'LineChart',
    color: 'neon-blue',
    topics: [
      'Statistical arbitrage',
      'Factor models',
      'Time series analysis',
      'Portfolio optimization',
      'Risk modeling',
    ],
    tools: ['Python', 'R', 'MATLAB', 'Julia', 'QuantLib'],
  },
  {
    id: 'aiml',
    title: 'AI/ML in Finance',
    slug: 'ai-ml-finance',
    description: 'Apply machine learning, deep learning, and NLP to predict markets and automate trading decisions',
    icon: 'Brain',
    color: 'neon-purple',
    topics: [
      'Sentiment analysis',
      'Deep learning for trading',
      'NLP for news analysis',
      'Reinforcement learning',
      'Alternative data',
    ],
    tools: ['TensorFlow', 'PyTorch', 'scikit-learn', 'Transformers', 'MLflow'],
  },
  {
    id: 'blockchain',
    title: 'Blockchain & DeFi',
    slug: 'blockchain-defi',
    description: 'Explore decentralized finance, smart contracts, and blockchain-based trading protocols',
    icon: 'Link',
    color: 'neon-pink',
    topics: [
      'Smart contracts',
      'DeFi protocols',
      'MEV & flashbots',
      'Liquidity pools',
      'Cross-chain bridges',
    ],
    tools: ['Solidity', 'Ethers.js', 'Hardhat', 'Web3.py', 'Foundry'],
  },
  {
    id: 'algo',
    title: 'Algorithmic Trading',
    slug: 'algorithmic-trading',
    description: 'Build and backtest automated trading strategies with comprehensive risk management',
    icon: 'Activity',
    color: 'neon-yellow',
    topics: [
      'Strategy development',
      'Backtesting frameworks',
      'Risk management',
      'Execution algorithms',
      'Live trading systems',
    ],
    tools: ['Python', 'Zipline', 'Backtrader', 'QuantConnect', 'MetaTrader'],
  },
  {
    id: 'fineng',
    title: 'Financial Engineering',
    slug: 'financial-engineering',
    description: 'Master derivatives pricing, structured products, and quantitative risk management',
    icon: 'Calculator',
    color: 'neon-green',
    topics: [
      'Options pricing',
      'Derivatives valuation',
      'Credit risk modeling',
      'Structured products',
      'Interest rate models',
    ],
    tools: ['Python', 'C++', 'QuantLib', 'Excel/VBA', 'Bloomberg Terminal'],
  },
];

// ============= PROJECTS DATA =============

export const projects = [
  {
    id: '1',
    title: 'Real-Time HFT Market Maker',
    slug: 'hft-market-maker',
    description: 'Low-latency market making bot with microsecond execution on crypto exchanges',
    category: 'HFT',
    tags: ['C++', 'WebSocket', 'Low-latency', 'Market Making'],
    image: '/projects/hft-maker.jpg',
    github: 'https://github.com/financetechclub/hft-market-maker',
    demo: 'https://demo.hft-maker.club',
    featured: true,
    metrics: {
      latency: '12μs',
      throughput: '50k ops/s',
      uptime: '99.98%',
    },
  },
  {
    id: '2',
    title: 'Multi-Factor Quant Strategy',
    slug: 'multi-factor-strategy',
    description: 'Systematic equity strategy using momentum, value, and quality factors',
    category: 'Quant Research',
    tags: ['Python', 'Pandas', 'Factor Models', 'Backtesting'],
    image: '/projects/quant-strategy.jpg',
    github: 'https://github.com/financetechclub/multi-factor',
    featured: true,
    metrics: {
      sharpe: '2.1',
      returns: '+34% annualized',
      maxDD: '-8.5%',
    },
  },
  {
    id: '3',
    title: 'Sentiment-Driven Trading Bot',
    slug: 'sentiment-trading-bot',
    description: 'ML model analyzing Twitter and news sentiment for trading signals',
    category: 'AI/ML',
    tags: ['Python', 'NLP', 'Transformers', 'Trading Bots'],
    image: '/projects/sentiment-bot.jpg',
    github: 'https://github.com/financetechclub/sentiment-bot',
    featured: true,
    metrics: {
      accuracy: '73%',
      signals: '150/day',
      coverage: '500+ stocks',
    },
  },
  {
    id: '4',
    title: 'DeFi Arbitrage Engine',
    slug: 'defi-arbitrage',
    description: 'Cross-DEX arbitrage scanner with MEV protection',
    category: 'Blockchain',
    tags: ['Solidity', 'Ethers.js', 'Flashbots', 'DeFi'],
    image: '/projects/defi-arb.jpg',
    github: 'https://github.com/financetechclub/defi-arbitrage',
    featured: false,
  },
  {
    id: '5',
    title: 'Options Pricing Dashboard',
    slug: 'options-dashboard',
    description: 'Real-time Greeks calculator and volatility surface visualization',
    category: 'Financial Engineering',
    tags: ['Python', 'Black-Scholes', 'React', 'Visualization'],
    image: '/projects/options-dash.jpg',
    demo: 'https://options.financetechclub.com',
    featured: false,
  },
  {
    id: '6',
    title: 'Portfolio Optimization Tool',
    slug: 'portfolio-optimizer',
    description: 'Mean-variance optimization with advanced constraints and risk parity',
    category: 'Quant Research',
    tags: ['Python', 'cvxpy', 'Optimization', 'Risk Management'],
    image: '/projects/portfolio-opt.jpg',
    github: 'https://github.com/financetechclub/portfolio-optimizer',
    featured: false,
  },
];

// ============= EVENTS DATA =============

export const upcomingEvents = [
  {
    id: '1',
    title: 'Introduction to Algorithmic Trading',
    slug: 'intro-algo-trading-workshop',
    description: 'Workshop covering basics of algorithmic trading, strategy development, and backtesting',
    date: '2025-11-20',
    time: '6:00 PM - 8:00 PM',
    location: 'Online (Zoom)',
    category: 'Workshop',
    speakers: ['Dr. Rajesh Kumar', 'Priya Sharma'],
    image: '/events/algo-workshop.jpg',
    registrationLink: '/events/register/1',
    seats: 50,
    seatsLeft: 23,
  },
  {
    id: '2',
    title: 'Career Panel: Quant Trading Roles',
    slug: 'quant-career-panel',
    description: 'Industry professionals share insights about careers in quantitative trading',
    date: '2025-11-25',
    time: '5:30 PM - 7:30 PM',
    location: 'Auditorium B, Main Campus',
    category: 'Panel Discussion',
    speakers: ['Multiple Industry Experts'],
    image: '/events/career-panel.jpg',
    registrationLink: '/events/register/2',
  },
  {
    id: '3',
    title: 'HFT Hackathon 2025',
    slug: 'hft-hackathon-2025',
    description: '24-hour hackathon building low-latency trading systems',
    date: '2025-12-05',
    time: '9:00 AM (Day 1) - 9:00 AM (Day 2)',
    location: 'Innovation Lab',
    category: 'Hackathon',
    speakers: [],
    image: '/events/hackathon.jpg',
    registrationLink: '/events/register/3',
    prizes: '₹1,50,000 in prizes',
  },
];

export const pastEvents = [
  {
    id: 'p1',
    title: 'Machine Learning for Finance Bootcamp',
    date: '2025-10-15',
    attendees: 120,
    image: '/events/ml-bootcamp.jpg',
  },
  {
    id: 'p2',
    title: 'Blockchain & DeFi Summit',
    date: '2025-09-22',
    attendees: 200,
    image: '/events/defi-summit.jpg',
  },
  {
    id: 'p3',
    title: 'Quantitative Trading Competition',
    date: '2025-08-30',
    attendees: 85,
    image: '/events/quant-comp.jpg',
  },
];

// ============= TEAM DATA =============

export const teamMembers = [
  {
    id: '1',
    name: 'Aarav Sharma',
    role: 'President',
    image: '/team/member1.jpg',
    bio: 'Quant researcher with interest in statistical arbitrage',
    linkedin: 'https://linkedin.com/in/aarav-sharma',
    github: 'https://github.com/aaravsharma',
    domain: 'Quantitative Research',
  },
  {
    id: '2',
    name: 'Priya Patel',
    role: 'Vice President',
    image: '/team/member2.jpg',
    bio: 'ML engineer specializing in NLP for financial markets',
    linkedin: 'https://linkedin.com/in/priya-patel',
    github: 'https://github.com/priyapatel',
    domain: 'AI/ML in Finance',
  },
  {
    id: '3',
    name: 'Rohit Verma',
    role: 'Technical Lead',
    image: '/team/member3.jpg',
    bio: 'Low-latency systems developer and HFT enthusiast',
    linkedin: 'https://linkedin.com/in/rohit-verma',
    github: 'https://github.com/rohitverma',
    domain: 'High-Frequency Trading',
  },
  {
    id: '4',
    name: 'Ananya Reddy',
    role: 'Events Head',
    image: '/team/member4.jpg',
    bio: 'Blockchain developer and DeFi researcher',
    linkedin: 'https://linkedin.com/in/ananya-reddy',
    github: 'https://github.com/ananyareddy',
    domain: 'Blockchain & DeFi',
  },
  {
    id: '5',
    name: 'Kabir Singh',
    role: 'Research Head',
    image: '/team/member5.jpg',
    bio: 'Financial engineer working on derivatives pricing',
    linkedin: 'https://linkedin.com/in/kabir-singh',
    github: 'https://github.com/kabirsingh',
    domain: 'Financial Engineering',
  },
  {
    id: '6',
    name: 'Diya Mehta',
    role: 'Marketing Lead',
    image: '/team/member6.jpg',
    bio: 'Algo trading strategist and risk manager',
    linkedin: 'https://linkedin.com/in/diya-mehta',
    github: 'https://github.com/diyamehta',
    domain: 'Algorithmic Trading',
  },
];

// ============= RESOURCES DATA =============

export const resources = [
  {
    id: '1',
    title: 'Getting Started with Quantitative Finance',
    slug: 'getting-started-quant-finance',
    description: 'Complete beginner guide to quant finance concepts and tools',
    category: 'Tutorial',
    tags: ['Beginner', 'Quant Finance', 'Python'],
    author: 'Aarav Sharma',
    date: '2025-10-15',
    readTime: '15 min',
    image: '/resources/quant-guide.jpg',
  },
  {
    id: '2',
    title: 'Building Your First Trading Algorithm',
    slug: 'first-trading-algorithm',
    description: 'Step-by-step tutorial on creating a simple momentum strategy',
    category: 'Tutorial',
    tags: ['Algo Trading', 'Python', 'Backtesting'],
    author: 'Priya Patel',
    date: '2025-10-10',
    readTime: '20 min',
    image: '/resources/algo-tutorial.jpg',
  },
  {
    id: '3',
    title: 'Understanding Market Microstructure',
    slug: 'market-microstructure-guide',
    description: 'Deep dive into order books, spreads, and liquidity',
    category: 'Research',
    tags: ['HFT', 'Market Microstructure', 'Advanced'],
    author: 'Rohit Verma',
    date: '2025-10-05',
    readTime: '25 min',
    image: '/resources/microstructure.jpg',
  },
  {
    id: '4',
    title: 'DeFi Protocols Explained',
    slug: 'defi-protocols-explained',
    description: 'Comprehensive overview of major DeFi protocols and mechanisms',
    category: 'Article',
    tags: ['Blockchain', 'DeFi', 'Smart Contracts'],
    author: 'Ananya Reddy',
    date: '2025-09-28',
    readTime: '18 min',
    image: '/resources/defi-explained.jpg',
  },
  {
    id: '5',
    title: 'Machine Learning for Trading: A Practical Approach',
    slug: 'ml-trading-practical',
    description: 'Real-world applications of ML in algorithmic trading',
    category: 'Tutorial',
    tags: ['AI/ML', 'Trading', 'Python'],
    author: 'Priya Patel',
    date: '2025-09-20',
    readTime: '30 min',
    image: '/resources/ml-trading.jpg',
  },
];
