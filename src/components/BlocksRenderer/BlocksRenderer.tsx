
export type BlocksContent = string;

export type BlocksRendererProps = { content: any };

export const BlocksRenderer = (props: BlocksRendererProps) => {
    return <>
        {props.content}
    </>
}