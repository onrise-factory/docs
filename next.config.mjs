import { createMDX } from 'fumadocs-mdx/next';
/** @type {import('next').NextConfig} */
const config = { output: 'export', images: { unoptimized: true } };
export default createMDX()(config);
