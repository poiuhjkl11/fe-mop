"use client";

import { CategoryPicker } from "@/components/category-picker";
import { POSITION_CATEGORIES } from "@/lib/position-categories";
import type { Tag } from "@/lib/types";

type PositionPickerProps = {
  options: Tag[];
  selectedIds: string[];
  max: number;
  onToggle: (id: string) => void;
};

const categories = POSITION_CATEGORIES.map(({ name, positions }) => ({ name, names: positions }));

// 포지션 선택(범주별). 동작은 CategoryPicker와 같다
export function PositionPicker(props: PositionPickerProps) {
  return <CategoryPicker label="포지션" categories={categories} {...props} />;
}
