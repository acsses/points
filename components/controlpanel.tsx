'use client'
import { SidebarProvider, SidebarTrigger,SidebarHeader,SidebarContent } from "@/components/ui/sidebar"
import { Sidebar } from "@/components/ui/sidebar" // 作成されるコンポーネント

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

import IconGallery from "@/components/Icons"
import DynamicInputList from "@/components/multiinput"
import { Input } from "@/components/ui/input"
import Icon from "@/components/Icon"

import { Point,PointLink } from "@/types/types"
import { useState } from "react"

export default function ControlPanel() {
  const [points, setPoints] = useState<Point | null>({
    id: "",
    name: "",
    data:{label:""},
    value: 0,
    icon: ""
  })

  const [links, setLinks] = useState<PointLink[]>([])

  return (
    <div >
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2 font-semibold">
          <div className="size-6 rounded bg-primary" />
          <span>My Application</span>
        </div>
      </SidebarHeader>

      <SidebarContent >
        <div className="flex w-[90%] gap-4 m-auto mt-2">
        <Dialog>
          {/* モーダルを開くトリガーボタン */}
          <DialogTrigger asChild>
            <Button variant="outline"><Icon name={points?.icon || "Coins"} size={40} /></Button>
          </DialogTrigger>
          {/* モーダルの中身 */}
          <DialogContent className="sm:max-w-[80vw] max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>プロファイルの編集</DialogTitle>
              <DialogDescription>
                アカウントの変更内容を入力してください。完了したら保存をクリックします。
              </DialogDescription>
            </DialogHeader>
            {/* ここにフォームなどのコンポーネントを自由に入れます */}
            <IconGallery onSelect={(name) => {
              const newPoints = { ...points, icon: name };
              setPoints(newPoints);
            }} />
            <DialogFooter>
              <Button type="submit">変更を保存</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Input
          type="text"
          placeholder="Name"
          className="mb-2"
          value={points?.name || ""}
          onChange={(e) => setPoints({ ...points, name: e.target.value,id: e.target.value })}
        />
        </div>
        <Input
          type="number"
          placeholder="Amount"
          className="mb-2 w-[90%] m-auto"
          value={points?.value || 0}
          onChange={(e) => setPoints({ ...points, value: Number(e.target.value) })}
        />
        <DynamicInputList onSave={(data) => {
          setLinks(data.map(item => 
            ({
              id: `${item.from}-${points?.id || ""}`,
              source: item.from,
              target: points?.id || "",
              rate:  item.toAmount / item.fromAmount
            })
          ))
        }} />
        

      </SidebarContent>
    </div>
  );
}