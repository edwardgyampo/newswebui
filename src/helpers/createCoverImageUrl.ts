import type { SampleImageUrlArgs } from "../models/MediaModel";


export function createImageUrl(args: SampleImageUrlArgs) {
    const baseUrl = "https://picsum.photos";
    const seed = args.seed;
    const w = args.width;
    const h = args.height;

    return `${baseUrl}/seed/${seed}/${w}/${h}`;
}
