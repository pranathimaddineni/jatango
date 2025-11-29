import { Box, Divider, FormControlLabel, Grid, Radio, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { useShopBySlug } from '../../api';
import UserIcon from '@/img/user.svg';
import ShopIcon from '@/img/shop.svg';
import { formLabelTypographyProps } from '../orders/search/filter/FilterMenuCard';

interface SelectStoreTypeProps {
  storetype?: 'individual' | 'business' | null;
}

export type StoreTypes = {
  individual: string;
  business: string;
};
const SelectStoreType: FC<SelectStoreTypeProps> = ({ storetype }) => {
  const theme = useMemo(() => createTheme(), []);
  const { query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [selectedStoreType, setSelectedStoreType] = useState<'individual' | 'business' | null>(storetype || null);
  const router = useRouter();
  const [loader, setLoader] = useState(false);

  const storeTypes = [
    { id: 'individual', icon: <IndividualIcon />, label: 'Individual' },
    { id: 'business', icon: <BusinessIcon />, label: 'Business' }
  ];

  const handleSelectStoreType = () => {
    setLoader(true);

    if (query.shopSlug && shop) {
      if (selectedStoreType === 'individual') {
        router.push(`/${query.shopSlug}/shopdetails/personalinfo`);
      } else if (selectedStoreType === 'business') {
        router.push(`/${query.shopSlug}/shopdetails/businessinfo`);
      }
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Store Type
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Will you be selling as an individual or as a business?{' '}
        </Paragraph>
        <FormDataBox>
          {storeTypes.map((storeType, index) => (
            <Grid container alignItems="center" padding="8px 16px" key={storeType.id}>
              <Grid item xs={2}>
                <IconContainer>{storeType.icon}</IconContainer>
              </Grid>
              <Grid item xs={10}>
                <StoreOptions
                  control={<StyledRadio />}
                  value={storeType.id}
                  label={storeType.label}
                  checked={selectedStoreType === storeType.id}
                  labelPlacement="start"
                  componentsProps={{
                    typography: { ...formLabelTypographyProps, fontSize: '20px', fontWeight: 'bold' }
                  }}
                  onChange={(e) =>
                    setSelectedStoreType((e.target as HTMLInputElement).value as 'individual' | 'business')
                  }
                />
              </Grid>
              {index === 0 && <StyledDivider />}
            </Grid>
          ))}
        </FormDataBox>

        <Paragraph size="xs" p="0 16px" color={colorTokens.textSubtle}>
          Only select business if you are a legally recognized business. Otherwise, select individual.
        </Paragraph>

        <Box paddingTop={'24px'} paddingBottom={'24px'}>
          <ContainedButton
            fullWidth
            loading={loader}
            size="large"
            onClick={() => handleSelectStoreType()}
            disabled={!selectedStoreType}
          >
            Continue
          </ContainedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
};
export default SelectStoreType;

const StoreOptions = styled(FormControlLabel)(() => ({
  display: 'flex',
  justifyContent: 'space-between'
}));

const StyledRadio = styled(Radio)(() => ({
  marginLeft: '25%',
  color: `${colors.gray300} !important`,
  '&.Mui-checked': {
    color: `${colorTokens.textPrimary} !important`
  }
}));

const IndividualIcon = styled(UserIcon)(() => ({
  fill: '#fff'
}));

const BusinessIcon = styled(ShopIcon)(() => ({
  fill: '#fff'
}));

const IconContainer = styled(Box)(() => ({
  backgroundColor: colors.gray500,
  width: '56px',
  height: '56px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '36px'
}));

const FormDataBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#fff',
  width: '100%',
  minHeight: '188px',
  [theme.breakpoints.up('sm')]: {
    width: '342px'
  }
}));
const StyledDivider = styled(Divider)(({ theme }) => ({
  borderColor: theme.palette.divider,
  marginTop: '10px',
  width: '100%'
}));
