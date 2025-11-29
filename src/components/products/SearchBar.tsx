import React, { FC, useState, useRef, forwardRef } from 'react';
import { Input, InputGroup, InputGroupProps, InputLeft, InputRight, Spinner } from '@jatango/design';
import { Clear, Search } from '@jatango/icons';
import mergeRefs from 'react-merge-refs';

export type SearchBarProps = Omit<InputGroupProps, 'onChange'> & {
  value?: string;
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  loading?: boolean;
  onSearch?: (query: string) => void;
  placeholder?: string;
};

const SearchBar: FC<SearchBarProps> = forwardRef(
  ({ placeholder, value, onChange, isDisabled, loading, onSearch, ...props }, ref) => {
    const [focused, setFocused] = useState<boolean>(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const fullRef = mergeRefs([inputRef, ref]);

    return (
      <InputGroup {...props}>
        <InputLeft>
          <Search color="gray.700" />
        </InputLeft>
        <Input
          ref={fullRef}
          isDisabled={isDisabled}
          variant="outline"
          backgroundColor={focused ? 'white' : 'gray.50'}
          placeholder={placeholder ?? 'Search'}
          inputSize="md"
          colorScheme={focused ? 'primary' : 'gray'}
          style={{ transition: 'background-color 0.25s ease' }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              if (inputRef.current) {
                inputRef.current.blur();
              }
              onSearch?.(value ?? '');
            }
          }}
        />
        {loading ? (
          <InputRight>
            <Spinner color="gray.700" />
          </InputRight>
        ) : (
          Boolean(value) && (
            <InputRight
              cursor="pointer"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange?.('');
                onSearch?.('');
              }}
            >
              <Clear color="gray.700" />
            </InputRight>
          )
        )}
      </InputGroup>
    );
  }
);

export default SearchBar;
