"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react" // アイコン用（必要に応じて）
import {SelectMenu} from "@/components/SelectMenu"

export default function DynamicInputList({onSave}:{onSave:(data:{ from: string; fromAmount: number; to: string; toAmount: number }[])=>void}) {
  // 入力値を管理する文字列の配列（初期値として空の入力を1つ用意）
  const [inputs, setInputs] = useState<{ from: string; fromAmount: number; to: string; toAmount: number }[]>([])

  // 入力値が変更されたときの処理
  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs]
    newInputs[index] = { ...newInputs[index], from: value }
    setInputs(newInputs)
  }

  // 新しいInputフィールドを追加する処理
  const addInputField = () => {
    setInputs([...inputs, { from: "", fromAmount: 0, to: "", toAmount: 0 }])
  }

  // 特定のInputフィールドを削除する処理
  const removeInputField = (index: number) => {
    // 最低1つは残したい場合は条件を追加
    if (inputs.length === 1) {
      setInputs([{ from: "", fromAmount: 0, to: "", toAmount: 0 }])
      return
    }
    const newInputs = inputs.filter((_, i) => i !== index)
    setInputs(newInputs)
  }

  // 送信時の処理
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("送信されたデータ:", inputs)
    onSave(inputs)
  }

  return (
    <div className="w-[90%] mx-auto p-2 space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-lg font-semibold">項目リスト</h2>
        
        <div className="space-y-2">
          {inputs.map((value, index) => (
            <div key={index} className="flex items-center gap-2">
              <SelectMenu
                value={value.from}
                selectProps={[
                  { value: "test2", label: `項目 s` },
                  { value: "test", label: `項目 d` }
                ]}
                onChange={(value) => {
                  console.log("fromが変更されました:", value)
                  const newInputs = [...inputs]
                  newInputs[index] = { ...newInputs[index], from: value }
                  console.log("newInputs:", newInputs)
                  setInputs(newInputs)
                  console.log("fromが変更されました:", inputs)
                }}
              />
              <Input
                type="number"
                placeholder={`項目 ${index + 1}`}
                value={value.fromAmount}
                onChange={(e) => {
                  const newInputs = [...inputs]
                  newInputs[index] = { ...newInputs[index], fromAmount: Number(e.target.value) }
                  setInputs(newInputs)
                }}
              />
              <Input
                type="number"
                placeholder={`項目 ${index + 1}`}
                value={value.toAmount}
                onChange={(e) => {
                  const newInputs = [...inputs]
                  newInputs[index] = { ...newInputs[index], toAmount: Number(e.target.value) }
                  setInputs(newInputs)
                }}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeInputField(index)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* フィールドを追加するボタン */}
        <Button
          type="button"
          variant="outline"
          className="w-full border-dashed"
          onClick={addInputField}
        >
          <Plus className="mr-2 h-4 w-4" />
          フィールドを追加
        </Button>

        {/* 送信ボタン */}
        <Button type="submit" className="w-full">
          保存する
        </Button>
      </form>
    </div>
  )
}
