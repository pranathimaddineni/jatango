import Stack from '@mui/material/Stack';
import React, { FC } from 'react';
import { Paragraph } from '../../theme/text-variants';
import { useRouter } from 'next/router';
import ColorBox from '../ColorBox';
import OutlineButton from '../buttons/OutlineButton';
import { NextParsedUrlQuery } from 'next/dist/server/request-meta';
import { Product } from '../../api';

interface VariantOptionsSelectorProps {
  product: Product;
  productOptions: any;
}

const VariantOptionsSelector: FC<VariantOptionsSelectorProps> = ({ product, productOptions }) => {
  const { query, push, pathname } = useRouter();

  const selectVariant = async (query: NextParsedUrlQuery) => {
    if (!product || !product.variants || !product.variants.nodes || !query) return null;

    const matchedVariant = product.variants.nodes.find((variant) => {
      let matchCount = 0;

      variant?.optionValues?.nodes?.forEach((optionValue) => {
        if (query[optionValue?.option?.name!] === optionValue?.label) {
          matchCount += 1;
        }
      });

      return matchCount === variant?.optionValues?.nodes?.length;
    });

    return matchedVariant ?? null;
  };
  return (
    <Stack gap="8px">
      {productOptions?.map((option: any, index: number) => {
        if (option?.optionValues?.nodes?.length! > 0) {
          return (
            <Stack gap="4px" key={index}>
              <Stack direction="row" gap="2px">
                <Paragraph size="sm" fontWeight="bold">
                  {option!.name} -
                </Paragraph>
                <Paragraph size="sm">{query[option!.name]}</Paragraph>
              </Stack>
              {option!.name === 'Color' ? (
                <Stack direction="row" columnGap="2px" rowGap="8px">
                  {option?.optionValues?.nodes?.map((color: any, index: number) => (
                    <ColorBox
                      key={index}
                      variant="variant"
                      selected={query.Color === color.label}
                      color={color?.color}
                      onClick={async () => {
                        const newQuery = { ...query, Color: color.label };
                        const newSelectedVariant = await selectVariant(newQuery);

                        push(
                          {
                            pathname: pathname,
                            query: { ...newQuery, variantId: newSelectedVariant?.id }
                          },
                          undefined,
                          { shallow: true }
                        );
                      }}
                    />
                  ))}
                </Stack>
              ) : (
                <Stack direction="row" columnGap="8px" rowGap="8px" flexWrap="wrap">
                  {option?.optionValues?.nodes?.map((optionValue: any, index: number) => (
                    <OutlineButton
                      onClick={async () => {
                        const newQuery = { ...query, [option!.name]: optionValue!.label };
                        const newSelectedVariant = await selectVariant(newQuery);
                        push(
                          {
                            pathname: pathname,
                            query: { ...newQuery, variantId: newSelectedVariant?.id }
                          },
                          undefined,
                          { shallow: true }
                        );
                      }}
                      active={query[option!.name] === optionValue?.label}
                      key={index}
                      size="small"
                    >
                      {optionValue?.label}
                    </OutlineButton>
                  ))}
                </Stack>
              )}
            </Stack>
          );
        }
      })}
    </Stack>
  );
};

export default VariantOptionsSelector;
