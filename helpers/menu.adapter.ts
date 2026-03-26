import { Menu } from "@/hooks/core/iam/useFullMenu";

export type Item = {
  title: string;
  url: string;
};

export type Submodulo = {
  title: string;
  icon?: string | null;
  isActive: boolean;
  items: Item[];
};

export type Modulo = Submodulo[];

export function mapMenuToSidebar(menu: Menu[]) {
  const out: Record<string, Modulo> = {};

  for (const md of menu) {
    const submodulo: Submodulo[] = [];

    for (const sm of md.groups) {
      const item: Item[] = [];

      for (const it of sm.children) {
        item.push({
          title: it.label,
          url: it.path ?? "#",
        });
      }

      submodulo.push({
        title: sm.label,
        icon: sm.icono,
        isActive: false,
        items: item,
      });
    }

    const key = md.label.trim().toUpperCase();

    if (!out[key]) {
      out[key] = submodulo;
    }
  }

  return out;
}
