export type Point ={
    id?: string;
    name?: string;
    data?: {label: string};
    value?: number;
    icon?: string;
}

export type PointLink = {
    id: string;
    source: string;
    target: string;
    rate: number;
}