"use client";

import { FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/modules/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/ui/components/select";

interface SelectFieldProps {
  form: any;
  name: string;
  label: string;
  description?: string;
  options: { value: string; label: string }[];
}

export const SelectField = ({ form, name, label, description, options }: SelectFieldProps) => (
  <FormField
    control={form.control}
    name={name}
    render={({ field }) => (
      <FormItem className="space-y-1">
        <FormLabel>{label}</FormLabel>
        {description && <FormDescription>{description}</FormDescription>}
        <Select onValueChange={field.onChange} value={field.value}>
          <FormControl>
            <SelectTrigger className="bg-white">
              <SelectValue />
            </SelectTrigger>
          </FormControl>
          <SelectContent className="bg-white">
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormItem>
    )}
  />
);
