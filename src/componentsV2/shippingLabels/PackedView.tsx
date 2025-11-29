import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import CustomCard from '../../components/cards/Card';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PackageIcon from '@/img/package-icon.svg';
import { Paragraph } from '../../theme/text-variants';
import { colors } from '../../theme/colors';
import GhostIconButton from '../buttons/IconButtons/GhostIconButton';

interface PackedViewProps {
  formState: { [key: string]: any };
  packedItems: any[];
}

const PackedView: FC<PackedViewProps> = ({ formState, packedItems }) => {
  return (
    <Stack spacing="16px">
      <CustomCard disableShadow>
        <Grid container alignItems="center">
          <Grid item xs={2}>
            <PackageIconGray />
          </Grid>
          <Grid item xs={8}>
            <Paragraph size="md" fontWeight="bold">
              {formState.packageType}
            </Paragraph>
            <Paragraph size="sm" color={colors.gray700}>
              {`${formState?.packageSize?.dimensions?.length} x ${formState?.packageSize?.dimensions?.width} x ${formState?.packageSize?.dimensions?.height} ${formState?.packageSize?.dimensions?.units}`}
            </Paragraph>
          </Grid>
          <Grid item xs={2}>
            <Box width="100%" display="flex" justifyContent="flex-end">
              <EditIconGray />
            </Box>
          </Grid>
        </Grid>
      </CustomCard>
      <Stack spacing="4px">
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Paragraph size="md" color={colors.black}>
            *Items
          </Paragraph>
          <GhostIconButton size="small">
            <EditIconGray />
          </GhostIconButton>
        </Stack>
        <Box>
          {packedItems?.map((item, index) => (
            <CustomCard
              disableShadow
              key={item.id}
              contentPadding="8px 16px 5px 16px"
              margin="0"
              borderRadius={packedItems.length > 1 ? (index % 2 === 0 ? '8px 8px 0 0' : '0 0 8px 8px') : '8px'}
            >
              <Grid container alignItems="center">
                <Grid item xs={1.5}>
                  <Paragraph size="md" fontWeight="bold">
                    {`${item.quantity}x`}
                  </Paragraph>
                </Grid>
                <Grid item xs={3.5} padding="0">
                  {/* <ProductImage src={item.variant?.product?.defaultImage?.thumbnailSrc} /> */}

                   {item.variant?.product?.defaultImage?.thumbnailSrc ? (
              <ProductImage
                src={item.variant?.product?.defaultImage?.thumbnailSrc || ''}
                alt={'product-image'}
                height={45}
                width={45}
              />
            ) : (
              <Box bgcolor={colors.gray400} height={'64px'} width={'64px'} borderRadius={'8px'}></Box>
            )}
                </Grid>
                <Grid item xs={7}>
                  <Paragraph ml="16px" size="md" fontWeight="bold">
                    {item.name}
                  </Paragraph>
                </Grid>
              </Grid>
            </CustomCard>
          ))}
        </Box>
      </Stack>
    </Stack>
  );
};

export default PackedView;

const ProductImage = styled('img')(() => ({
  borderRadius: '10px',
  width: '100%',
  height: '100%'
}));

const PackageIconGray = styled(PackageIcon)(() => ({
  fill: colors.gray800
}));

const EditIconGray = styled(EditOutlinedIcon)(() => ({
  fill: colors.gray800
}));