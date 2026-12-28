import { createPage } from '@/components/site';

const page = createPage('vi');

export const dynamicParams = false;
export const generateStaticParams = page.params;
export const generateMetadata = page.metadata;
export default page.Page;
