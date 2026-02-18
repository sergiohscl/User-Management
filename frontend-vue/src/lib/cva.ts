type VariantMap = Record<string, Record<string, string>>;
type DefaultVariants = Record<string, string | undefined>;

type CvaConfig = {
  variants?: VariantMap;
  defaultVariants?: DefaultVariants;
};

type VariantProps<T extends CvaConfig> =
  T["variants"] extends VariantMap
    ? {
        [K in keyof T["variants"]]?: keyof T["variants"][K] & string;
      }
    : Record<string, never>;

export function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * cva(base, { variants, defaultVariants })
 * retorna função que recebe { variantA: "x", size: "sm", class: "..." }
 */
export function cva<T extends CvaConfig>(base: string, config?: T) {
  return (props?: VariantProps<T> & { class?: string }) => {
    const variants = config?.variants ?? {};
    const defaultVariants = config?.defaultVariants ?? {};

    const out: string[] = [base];

    const merged = { ...defaultVariants, ...(props ?? {}) } as Record<string, string | undefined>;

    for (const variantKey of Object.keys(variants)) {
      const variantValue = merged[variantKey];
      if (variantValue && variants[variantKey]?.[variantValue]) {
        out.push(variants[variantKey][variantValue]);
      }
    }

    if (props?.class) out.push(props.class);

    return cn(...out);
  };
}
