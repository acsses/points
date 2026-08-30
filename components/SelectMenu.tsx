import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SelectMenu({ value, selectProps,onChange }: { value: string; selectProps?: { value: string; label: string }[]; onChange?: (value: string) => void }) {
  
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="選択してください" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {(() => {
            return (
                selectProps?.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))
            )
          })()}
          {/* Removed static items as they are now rendered dynamically above */}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
