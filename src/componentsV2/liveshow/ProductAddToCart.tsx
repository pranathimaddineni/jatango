import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { Paragraph } from '@/theme/text-variants';
import { ColorOptionValue, Product } from '@/api';
import OutlineButton from '../buttons/OutlineButton';
import { colorTokens } from '../../theme/color-tokens';
import { useRouter } from 'next/router';

interface ProductAddToCartProps {
  product: Product;
}

const ProductAddToCart: FC<ProductAddToCartProps> = ({ product }) => {
  const { push, pathname, query } = useRouter();

  const handleOptionClick = (option: string, value: string) => {
    push(
      {
        pathname: pathname,
        query: {
          ...query,
          [option]: value
        }
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <Stack gap="16px" p="8px 16px">
      {product?.options?.nodes?.map((opt) => (
        <Stack gap="8px">
          <Stack direction="row" gap="4px">
            <Paragraph size="md" fontWeight="bold">
              {opt?.name} -
            </Paragraph>
            <Paragraph size="md">{query[opt?.name!]}</Paragraph>
          </Stack>
          <Stack>
            {opt?.name === 'Color' ? (
              opt.optionValues?.nodes?.map((node, index) => (
                <Stack direction="row" gap="8px" key={index}>
                  <ColorSwatch
                    selected={query.Color === node?.label}
                    onClick={() => handleOptionClick('Color', (node as ColorOptionValue)?.label)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle
                        cx="20"
                        cy="20"
                        r="19"
                        fill={(node as ColorOptionValue)?.color}
                        stroke="white"
                        stroke-width="2"
                      />
                    </svg>
                  </ColorSwatch>
                </Stack>
              ))
            ) : (
              <Stack direction="row" gap="8px">
                {opt?.optionValues?.nodes?.map((node, index) => (
                  <OutlineButton
                    key={index}
                    size="medium"
                    minWidth="40px"
                    active={query[opt?.name] === node?.label}
                    onClick={() => handleOptionClick(opt.name, node?.label as string)}
                  >
                    {node?.label}
                  </OutlineButton>
                ))}
              </Stack>
            )}
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
};

export default ProductAddToCart;

const ColorSwatch = styled(Box)<{ selected?: boolean }>(({ selected }) => ({
  backgroundColor: 'transparent',
  width: '42px',
  height: '42px',
  borderRadius: '40px',
  border: selected ? `2px solid ${colorTokens.borderSelected}` : 'none',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}));
