import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { TriggerRef } from '@rn-primitives/select';
import * as React from 'react';
import { View } from 'react-native';

export default function Screen() {
  const ref = React.useRef<TriggerRef>(null);

  function onTouchStart() {
    if (ref.current) {
      console.log(ref.current);
      ref.current.open();
    }
  }

  return (
    <View className="flex-1 items-center justify-center">
      <Select>
        <SelectTrigger onTouchStart={onTouchStart} ref={ref} className="w-[180px]">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent className="w-[180px]">
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem label="Apple" value="apple">
              Apple
            </SelectItem>
            <SelectItem label="Banana" value="banana">
              Banana
            </SelectItem>
            <SelectItem label="Blueberry" value="blueberry">
              Blueberry
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </View>
  );
}
