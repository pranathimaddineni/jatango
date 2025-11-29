import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import { styled } from '@mui/material/styles';
import React, { Dispatch, FC, SetStateAction } from 'react';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import { Paragraph } from '../../theme/text-variants';
import Image from 'next/image';

interface ShippingOptionsProps {
  rate: any;
  package: any;
  packages?: any[];
  setPackages?: Dispatch<SetStateAction<any[]>>;
  lowest?: boolean;
  setShowShippingOptions?: Dispatch<SetStateAction<boolean>>;
  index?: number;
}

const ShippingOptions: FC<ShippingOptionsProps> = ({
  rate,
  package: pkg,
  packages,
  setPackages,
  lowest,
  setShowShippingOptions,
  index
}) => {
  const handleShippingOption = (
    rateId: string,
    amount: string | number,
    orderPackageId: string,
    rate: ShippingOptionsProps
  ) => {
    setPackages?.((prevPackages: any[]) =>
      prevPackages.map((item) =>
        item.orderPackageId === orderPackageId ? { ...item, rateId: rateId, amount: amount, rate: rate } : item
      )
    );
    setShowShippingOptions?.(false);
  };

  const isRateSelected = (rateId: string) => {
    const selectedOption = packages?.find((option) => option?.rateId === rateId);
    return selectedOption ? true : false;
  };

  return (
    <>
      {lowest ? (
        <ShippoOptions low={true} borderRadius={'8px'}>
          <ShippingDetails display={'flex'} justifyContent={'space-between'} padding={'16px'}>
            <Box display={'flex'} gap={`16px`} width={'70%'}>
              <Image src={rate?.providerImage200} alt="provider" height={48} width={48} />
              <Box>
                <Paragraph size="sm" fontWeight={'bold'}>
                  {rate?.servicelevel?.name}
                </Paragraph>
                <Paragraph size="xs" color={colors.gray700}>
                  Estimated delivery in {rate?.estimatedDays} business days
                </Paragraph>
              </Box>
            </Box>
            <Box>
              <Paragraph size="xs" fontWeight={'bold'} color={colorTokens.iconPrimary} whiteSpace={'nowrap'}>
                Lowest Rate
              </Paragraph>
              <Paragraph size="xl" fontWeight={'bold'}>
                ${rate.amount}
              </Paragraph>
            </Box>
          </ShippingDetails>
        </ShippoOptions>
      ) : (
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={'16px'}
          marginBottom={'8px'}
          onClick={() => handleShippingOption(rate?.objectId, rate?.amount, pkg.orderPackageId, rate)}
        >
          <ShippoOptions borderRadius={'8px'} active={isRateSelected(rate?.objectId)}>
            <ShippingDetails display={'flex'} gap={`16px`} padding={'16px'}>
              <Image src={rate?.providerImage200} alt="provider" height={48} width={48} />
              <Box>
                <Paragraph size="lg" fontWeight={'bold'}>
                  {rate?.servicelevel?.name}
                </Paragraph>
                <Paragraph size="xs" color={colors.gray700}>
                  Estimated delivery in {rate?.estimatedDays} business days
                </Paragraph>
              </Box>
            </ShippingDetails>
            <Pricing
              display={'flex'}
              gap={'24px'}
              padding={'16px'}
              justifyContent={'flex-end'}
              active={isRateSelected(rate?.objectId)}
            >
              {index === 0 && (
                <Box display={'flex'} alignItems={'center'} bgcolor={colorTokens.backgroundPrimary} padding={'2px 6px 2px 6px'} borderRadius={'4px'}>
                  <Paragraph size="2xs" fontWeight={'bold'} color={colors.white}>
                    Lowest Rate
                  </Paragraph>
                </Box>
              )}
              <Paragraph size="lg" fontWeight={'bold'}>
                ${rate.amount}
              </Paragraph>
              <StyledRadio checked={isRateSelected(rate?.objectId)} />
            </Pricing>
          </ShippoOptions>
        </Box>
      )}
    </>
  );
};

export default ShippingOptions;

const Pricing = styled(Box)<{ active?: boolean }>(({ active }) => ({
  borderBottomLeftRadius: '8px',
  borderBottomRightRadius: '8px',
  background: active ? colors.green200 : colors.green100
}));

const ShippoOptions = styled(Box)<{ active?: boolean; low?: boolean }>(({ active, low }) => ({
  border: active
    ? `2px solid ${colorTokens.borderSelected}`
    : low
    ? `1px solid ${colorTokens.borderSelected}`
    : `2px solid ${colorTokens.borderDark}`,
  background: active || low ? colorTokens.backgroundSelected : colorTokens.backgroundDefault
}));

const ShippingDetails = styled(Box)(() => ({
  borderTopLeftRadius: '8px',
  borderTopRightRadius: '8px'
}));

const StyledRadio = styled(Radio)(() => ({
  marginTop: '8px',
  color: `${colors.gray300} !important`,
  backgroundColor: colors.white,
  height: '10px',
  width: '10px',
  '&.Mui-checked': {
    color: `${colorTokens.textPrimary} !important`,
    backgroundColor: 'none',
    height: '10px',
    width: '10px'
  }
}));
