'use client';

import * as React from 'react';
import { Check, ChevronsUpDown, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';

export interface MultiSelectComboboxProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
  quickSelectGroups?: {
    label: string;
    domains: string[];
  }[];
}

export function MultiSelectCombobox({
  options,
  selected,
  onChange,
  placeholder = 'Select items...',
  searchPlaceholder = 'Search...',
  emptyText = 'No items found.',
  className,
  quickSelectGroups,
}: MultiSelectComboboxProps) {
  const [open, setOpen] = React.useState(false);

  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter(item => item !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  const handleRemove = (value: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter(item => item !== value));
  };

  const handleQuickSelect = (domains: string[]) => {
    const allSelected = domains.every(d => selected.includes(d));
    if (allSelected) {
      // Deselect all from this group
      onChange(selected.filter(item => !domains.includes(item)));
    } else {
      // Select all from this group (merge with existing selection)
      const newSelected = [...new Set([...selected, ...domains])];
      onChange(newSelected);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-full justify-between', className)}
        >
          <div className="flex max-w-full flex-wrap gap-1 overflow-hidden">
            {selected.length === 0 ? (
              <span className="text-muted-foreground">{placeholder}</span>
            ) : (
              selected.slice(0, 2).map(value => (
                <Badge key={value} variant="secondary" className="mr-1 text-xs">
                  <span className="max-w-[120px] truncate">{value}</span>
                  <button
                    className="ring-offset-background focus:ring-ring ml-1 rounded-full outline-none focus:ring-2 focus:ring-offset-2"
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        handleRemove(value, e as unknown as React.MouseEvent);
                      }
                    }}
                    onMouseDown={e => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onClick={e => handleRemove(value, e)}
                  >
                    <X className="text-muted-foreground hover:text-foreground h-3 w-3" />
                  </button>
                </Badge>
              ))
            )}
            {selected.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{selected.length - 2} more
              </Badge>
            )}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            {quickSelectGroups && quickSelectGroups.length > 0 && (
              <CommandGroup>
                {quickSelectGroups.map(group => {
                  const allSelected = group.domains.every(d => selected.includes(d));
                  return (
                    <CommandItem
                      key={group.label}
                      onSelect={() => handleQuickSelect(group.domains)}
                      className={cn('cursor-pointer justify-between', allSelected && 'bg-accent/50')}
                    >
                      <span className="font-medium">{group.label}</span>
                      <Check className={cn('h-4 w-4', allSelected ? 'opacity-100' : 'opacity-0')} />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}
            <CommandGroup>
              {options.map(option => (
                <CommandItem
                  key={option}
                  value={option}
                  onSelect={() => handleSelect(option)}
                  className={cn('justify-between', selected.includes(option) && 'bg-accent/50')}
                >
                  <span className="truncate">{option}</span>
                  <Check className={cn('h-4 w-4', selected.includes(option) ? 'opacity-100' : 'opacity-0')} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
