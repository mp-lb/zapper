import { getMDXComponents, useMDXComponents } from '@mplb/fumadocs-preset';

export { getMDXComponents, useMDXComponents };

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
