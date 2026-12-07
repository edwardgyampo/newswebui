import type { JSX } from "react";

export type BlocksContent = JSX.Element;

export type BlocksRendererProps = { content: any };

// Placeholder component for rendering rich text.
export const BlocksRenderer = (props: BlocksRendererProps) => {
    return <>
        {props.content}
    </>
}