const pages = process.env.GITHUB_PAGES === 'true';
module.exports = {
  reactStrictMode: false,
  transpilePackages: ['three'],
  ...(pages ? { output: 'export', basePath: '/kera-the-fallen-lord', images: { unoptimized: true } } : {}),
};
