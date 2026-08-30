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

export default function ControlPanel() {
  return (
    <div>
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2 font-semibold">
          <div className="size-6 rounded bg-primary" />
          <span>My Application</span>
        </div>
      </SidebarHeader>

      <SidebarContent >
        <Dialog>
          {/* モーダルを開くトリガーボタン */}
          <DialogTrigger asChild>
            <Button variant="outline">モーダルを開く</Button>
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
            <IconGallery onSelect={(name) => console.log(name)} />
            <DialogFooter>
              <Button type="submit">変更を保存</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Input
          type="text"
          placeholder="Name"
          className="mb-2"
        />
        <Input
          type="number"
          placeholder="Amount"
          className="mb-2"
        />
        <DynamicInputList />
      </SidebarContent>
    </div>
  );
}