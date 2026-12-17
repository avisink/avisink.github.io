// Tiny real logos, bundled locally so they look identical on every device.
const files = import.meta.glob('../assets/logos/*.{svg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const logos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url])
)

// skill name -> logo file
export const SKILL_LOGOS = {
  Python: 'python',
  JavaScript: 'javascript',
  Swift: 'swift',
  Java: 'java',
  'C/C++': 'c-plusplus',
  R: 'r-lang',
  SQL: 'postgresql',
  'HTML/CSS': 'html-5',
  React: 'react',
  'Node.js': 'nodejs-icon',
  Flask: 'flask',
  SwiftUI: 'swift',
  Firebase: 'firebase',
  PostgreSQL: 'postgresql',
  Prisma: 'prisma',
  Postman: 'postman-icon',
  pandas: 'pandas-icon',
  NumPy: 'numpy',
  PyTorch: 'pytorch-icon',
  TensorFlow: 'tensorflow',
  OpenCV: 'opencv',
  Seaborn: 'seaborn-icon',
  Jupyter: 'jupyter',
  Tableau: 'tableau-icon',
  AWS: 'aws',
  'Claude API': 'claude-icon',
  Salesforce: 'salesforce',
  'Linux/Unix': 'linux-tux',
  Bash: 'bash-icon',
  'Git & GitHub': 'github-icon',
}

export const Logo = ({ name, className = 'logo', size }) =>
  logos[name] ? (
    <img src={logos[name]} alt="" className={className} width={size} height={size} loading="lazy" decoding="async" />
  ) : null
