"use client";

import { CategoryPicker } from "@/components/category-picker";
import { TECH_STACK_CATEGORIES } from "@/lib/tech-stack-categories";
import type { Tag } from "@/lib/types";

type TechStackPickerProps = {
  options: Tag[];
  selectedIds: string[];
  max: number;
  onToggle: (id: string) => void;
};

const categories = TECH_STACK_CATEGORIES.map(({ name, stacks }) => ({ name, names: stacks }));

// 기술 스택 선택(범주별). 동작은 CategoryPicker와 같다
export function TechStackPicker(props: TechStackPickerProps) {
  return <CategoryPicker label="기술 스택" categories={categories} {...props} />;
}
