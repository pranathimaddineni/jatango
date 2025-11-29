import { Box, Checkbox, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useMemo, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import Carrier1 from '../../img/carrier1.svg';
import Carrier2 from '../../img/carrier2.svg';
import Carrier3 from '../../img/carrier3.svg';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import { colors } from '../../theme/colors';
import { toGidString, useSetUpShop, useShopBySlug } from '../../api';

interface ActivateShippingCarriersProps {}

export type TermItem = {
  title: string;
  linkText: string;
  url: string;
};

export type Section = {
  heading: string;
  terms: TermItem[];
};
const ActivateShippingCarriers: FC<ActivateShippingCarriersProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [isChecked, setIsChecked] = useState(shop?.isCarierTnCAccepted || false);
  const [termsList, setTermsList] = useState(false);
  const [setUpShop, { loading }] = useSetUpShop();
  const [loader, setLoader] = useState(false);

  const termsData: Section[] = [
    {
      heading: 'USPS Funding Terms of Service',
      terms: [
        {
          title: 'Stamps.com Terms and Conditions',
          linkText: 'Stamps.com Terms and Conditions',
          url: 'https://www.stamps.com/conditions/'
        },
        {
          title: 'Stamps.com Privacy Policy',
          linkText: 'Stamps.com Privacy Policy',
          url: 'https://www.stamps.com/privacy-policy/'
        }
      ]
    }
    //,
    // {
    //   heading: 'Carrier Terms of Service',
    //   terms: [
    //     {
    //       title: 'UPS Promotional Rates Agreement',
    //       linkText: 'UPS Promotional Rates Agreement',
    //       url: 'https://www.ups.com/assets/resources/media/en_US/UPS_DAP_TC.pdf'
    //     },
    //     {
    //       title: 'UPS Technology Agreement',
    //       linkText: 'UPS Technology Agreement',
    //       url: 'https://www.ups.com/assets/resources/media/en_US/UTA.pdf'
    //     },
    //     {
    //       title: 'List of Prohibited Items',
    //       linkText: 'List of Prohibited Items',
    //       url: 'https://www.ups.com/us/en/support/shipping-support/shipping-special-care-regulated-items/prohibited-items.page'
    //     }
    //   ]
    // },
    // {
    //   heading: 'Carrier Terms of Service',
    //   terms: [
    //     {
    //       title: 'FedEx Terms of Use',
    //       linkText: 'FedEx Terms of Use',
    //       url: 'https://www.fedex.com/en-us/terms-of-use.html'
    //     },
    //     {
    //       title: 'FedEx Privacy Policy',
    //       linkText: 'FedEx Privacy Policy',
    //       url: 'https://www.fedex.com/en-us/trust-center/global-privacy-policy.html'
    //     }
    //   ]
    // }
  ];

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };

  const toggleTermsList = () => {
    setTermsList(!termsList);
  };

  const handleShippingCarriers = () => {
    setLoader(true);
    if (query.shopSlug && shop) {
      setUpShop({
        shopId: toGidString('Shop', shop.id as string),
        isSellerGuidelinesAgreed: null,
        isCarierTnCAccepted: true,
        shopType: null
      }).then(() => {
        push(`/${query.shopSlug}/shopdetails/store-address`);
      });
    }
  };

  const TermsListItem: FC<{ title: string; linkText: string; url: string }> = ({ title, linkText, url }) => (
    <>
      <Paragraph size="sm" fontWeight={'bold'} color={colorTokens.textSubtle} marginTop={'8px'}>
        {title}
      </Paragraph>
      <Paragraph
        size="xs"
        color={colorTokens.textLink}
        onClick={() => {
          window.open(url, '_blank');
        }}
      >
        {linkText}
      </Paragraph>
    </>
  );

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="lg" color={colorTokens.textPrimary}>
          Activate Shipping Carriers
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Please review and agree to Jatango’s preferred carrier’s Terms of Service to gain access to special discounted
          shipping rates.
        </Paragraph>

        <Box
          display={'flex'}
          justifyContent={'center'}
          paddingTop={'24px'}
          paddingLeft={'15px'}
          paddingRight={'15px'}
          paddingBottom={'24px'}
        >
          <Carrier1 />
          {/* <Carrier2 />
          <Carrier3 /> */}
        </Box>
        <Box display="flex" alignItems="center">
          <StyledCheckbox checked={isChecked} onChange={handleCheckboxChange} />
          <Paragraph size="sm">
            I agree to the{' '}
            <Paragraph fontWeight="bold" size="sm" component="span" onClick={toggleTermsList}>
              Terms and Services
            </Paragraph>
          </Paragraph>
          {termsList ? (
            <ExpandLess cursor="pointer" onClick={toggleTermsList} />
          ) : (
            <ExpandMore cursor="pointer" onClick={toggleTermsList} />
          )}
        </Box>

        {termsList && (
          <Box bgcolor={colorTokens.backgroundScreen} padding="16px" marginTop="8px">
            {termsData.map((section, index) => (
              <Box key={index} marginTop={index !== 0 ? '24px' : '0'}>
                <Heading size="sm" fontWeight={'bold'} color={colorTokens.textSubtle}>
                  {section.heading}
                </Heading>
                {section.terms.map((term, termIndex) => (
                  <TermsListItem key={termIndex} title={term.title} linkText={term.linkText} url={term.url} />
                ))}
              </Box>
            ))}
          </Box>
        )}

        <Box paddingTop={'24px'} paddingBottom={'24px'}>
          <ContainedButton
            fullWidth
            loading={loading || loader}
            size="large"
            disabled={!isChecked}
            onClick={() => handleShippingCarriers()}
          >
            Continue
          </ContainedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default ActivateShippingCarriers;

export const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};
  &.Mui-checked {
    color: ${colors.purple500};
  }
  & .MuiSvgIcon-root {
    font-size: 28px;
  }
`;
