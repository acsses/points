export type Point ={
    id: number;
    name: string;
    data: {label: string};
    value: number;
    icon: string;
}

export type PointLink = {
    id: number;
    source: number;
    target: number;
    rate: number;
}