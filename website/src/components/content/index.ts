/**
 * Components available in every MDX article, video, experiment and project
 * without an import: the detail pages pass them to <Content components={…} />.
 */
import CodeBlock from "./CodeBlock.astro";
import Prompt from "./Prompt.astro";
import Terminal from "./Terminal.astro";

export const mdxComponents = { CodeBlock, Prompt, Terminal };
