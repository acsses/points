"use client";

import Image from "next/image";
import { useCallback } from "react";
import  {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";



// 初期ノードとエッジの定義
const initialNodes = [
  {
    id: "1",
    type: "input",
    data: { label: "スタート" },
    position: { x: 250, y: 5 },
  },
  {
    id: "2",
    data: { label: "処理" },
    position: { x: 250, y: 100 },
  },
  {
    id: "3",
    type: "output",
    data: { label: "完了" },
    position: { x: 250, y: 200 },
  },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
];

export default function Home() {
  const [nodes, setNodes] = useNodesState(initialNodes);
  const [edges, setEdges] = useEdgesState(initialEdges);

  // 接続処理
  const onConnect = useCallback(
    (params:any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  return (
    
    <div className="bg-zinc-50 font-sans">
      <main className=" w-full w-[100vw] bg-white dark:bg-black sm:items-start h-[100vh]">
        <ReactFlow nodes={nodes} edges={edges} onConnect={onConnect} fitView style={{height: '100%'}}>
          <Controls />
          <Background />
        </ReactFlow>
      </main>
    </div>
  );
}
