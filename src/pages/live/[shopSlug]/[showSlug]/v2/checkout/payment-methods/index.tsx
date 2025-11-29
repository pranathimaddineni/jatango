import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import React, { ReactNode, useEffect, useState } from 'react';
import TextButton from '@/componentsV2/buttons/TextButton';
import { Heading, Overline, Paragraph } from '@/theme/text-variants';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { colorTokens } from '@/theme/color-tokens';
import OutlineIconButton from '@/componentsV2/buttons/IconButtons/OutlineIconButton';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { CardBrand, useCheckout, useUpdateCheckout, useViewerCustomer, useCreateOrderFromCheckout } from '@/api';
import Slider from '@/componentsV2/slider/Slider';
import CustomCard from '@/components/cards/Card';
import { useRouter } from 'next/router';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';
import VisaIcon from '@/img/Monochrome=False, Brand=Visa.svg';
import DiscoverIcon from '@/img/Monochrome=False, Brand=Discover.svg';
import AmexIcon from '@/img/Monochrome=False, Brand=American Express.svg';
import MastercardIcon from '@/img/Monochrome=False, Brand=MasterCard.svg';
import DinersClubIcon from '@/img/Monochrome=False, Brand=Diners Club.svg';
import { CardBrand as CardBrandMetaData } from '@/api';

import AfterPayIcon from 'src/img/Afterpay.svg';

import OutlineButton from '../../../../../../../componentsV2/buttons/OutlineButton';
import SnackbarComponent from '../../../../../../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../../../../../../../components/forms/ShippingForm';
import MultiItemSlider from '../../../../../../../componentsV2/slider/MultiItemSlider';
import { SpliScreenBreakPoints } from '../../../../../../../MetaData';
import { useSplitScreen } from '../../../../../../../lib';

const theme = createTheme({});

const PaymentMethods = () => {
  const { customerPaymentMethods, loading: loadingCustomer, fetchMore } = useViewerCustomer();

  const router = useRouter();

  const { checkout, loading: loadingInitialCheckoutInfo } = useCheckout(router.query.id as string);
  const [updateCheckout, { loading: updatingCheckout }] = useUpdateCheckout();

  const [localPickup, setLocalPickup] = useState(false);
  const { snackbar } = router.query;
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(checkout?.customerPaymentMethodId);
  const [routingBack, setRoutingBack] = useState(false);
  const [backButtonClicked, setBackButtonClicked] = useState(false);
  const [afterPayButtonClicked, setafterPayButtonClicked] = useState(false);

  const [creditCardButtonClicked, setCreditCardButtonClicked] = useState(false);
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const isSplitScreen = useSplitScreen();

  useEffect(() => {
    if (snackbar === 'true') {
      setOpenSnackbar({
        open: true,
        description: 'Failed to add Afterpay. Please use a different payment method.'
      });
    }
  }, [snackbar]);

  const { AMEX, DISCOVER, DINERS, VISA, MASTERCARD } = CardBrandMetaData;

  const carouselSettings = {
    dots: false,
    infinite: false,
    speed: 350,
    slidesToShow: 1.8,
    slidesToScroll: 1.8,
    arrows: false
  };

  useEffect(() => {
    setSelectedPaymentMethod(checkout?.customerPaymentMethodId);
  }, [checkout?.customerPaymentMethodId]);

  const onPaymentMethodSelect = async (paymentMethodId: string) => {
    const { checkout: updatedCheckout, errors } = await updateCheckout({
      checkoutId: checkout?.id!,
      customerPaymentMethodId: paymentMethodId
    });

    setSelectedPaymentMethod(updatedCheckout?.customerPaymentMethodId);

    router.push(
      `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout?id=${router.query.id}&updated=payment`
    );
  };

  useEffect(() => {
    router.events.on('routeChangeStart', () => {
      setRoutingBack(true);
    });
  }, [router]);

  const renderCreditCardIcon = (brand: CardBrand) => {
    switch (brand) {
      case AMEX:
        return <AmexIcon />;
      case DISCOVER:
        return <DiscoverIcon />;
      case VISA:
        return <VisaIcon/>;
      case MASTERCARD:
        return <MastercardIcon />;
      case DINERS:
        return <DinersClubIcon />;
      default:
        break;
    }
  };
  const handleAfterPayButtonClick = () => {
    setafterPayButtonClicked(true);
    router.push(
      `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout/payment-methods/afterpaycheckout?id=${router.query.id}`
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay
        isSplitScreen={isSplitScreen}
        open={
          (updatingCheckout || routingBack || loadingCustomer || loadingInitialCheckoutInfo) &&
          !creditCardButtonClicked &&
          !backButtonClicked &&
          !afterPayButtonClicked
        }
        loadingText={
          loadingCustomer || loadingInitialCheckoutInfo
            ? 'Loading...'
            : updatingCheckout
            ? 'Updating payment method...'
            : 'Taking you back to Checkout...'
        }
      />
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" p="0 16px 0 0">
          <TextButton
            size="small"
            loading={backButtonClicked}
            onClick={() => {
              setBackButtonClicked(true);
              router.push(`/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout?id=${router.query.id}`);
            }}
          >
            <Stack direction="row" columnGap="4px">
              <ArrowBackOutlinedIcon />
              Back
            </Stack>
          </TextButton>
          <Heading size="md" color={colorTokens.textPrimary}>
            <Stack direction="row" columnGap="16px">
              Payment Methods
            </Stack>
          </Heading>
        </Stack>
      </Box>
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" p="8px 16px">
          <Overline size="sm">CREDIT CARDS</Overline>
          <OutlineIconButton
            loading={creditCardButtonClicked}
            onClick={() => {
              setCreditCardButtonClicked(true);
              router.push(
                `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout/payment-methods/new?id=${router.query.id}`
              );
            }}
          >
            <AddRoundedIcon />
          </OutlineIconButton>
        </Stack>
        <Stack>
          {customerPaymentMethods?.length > 0 ? (
            <Stack>
              {/* <Slider carouselSettings={carouselSettings}>
                {customerPaymentMethods.map(({ id, name, brand, last4, expMonth, expYear }, index) => (
                  <Box
                    key={index}
                    onClick={() => {
                      if (!localPickup) {
                        onPaymentMethodSelect(id);
                      }
                    }}
                  >
                    <PaymentMethodCard
                      margin={`0 0 0 16px`}
                      contentPadding="8px 16px"
                      selected={selectedPaymentMethod === id}
                    >
                      <Stack direction="row" gap="8px" alignItems="center" justifyContent="space-between">
                        <Stack>{renderCreditCardIcon(brand as CardBrand)}</Stack>
                        <Stack>
                          <TruncatedText size="sm" fontWeight="bold">
                            {name}
                          </TruncatedText>
                          <Stack>
                            <Stack direction="row" alignItems="center">
                              <Paragraph color={colorTokens.textDefault} size="md">
                                ••••
                              </Paragraph>
                              <Paragraph size="sm">{last4}</Paragraph>
                            </Stack>
                            <Paragraph size="xs">Expires {`${expMonth}/${expYear!.toString().slice(-2)}`}</Paragraph>
                          </Stack>
                        </Stack>
                      </Stack>
                    </PaymentMethodCard>{' '}
                  </Box>
                ))}
              </Slider> */}
              <SliderContainer isSplitScreen={isSplitScreen}>
                <MultiItemSlider slidesToShow={2} slidesToScroll={1} gap={16} padding={16}>
                  {customerPaymentMethods.map(({ id, name, brand, last4, expMonth, expYear }, index) => (
                    <Box
                      key={index}
                      onClick={() => {
                        if (!localPickup) {
                          onPaymentMethodSelect(id);
                        }
                      }}
                    >
                      <PaymentMethodCard
                        contentPadding="8px 16px"
                        selected={selectedPaymentMethod === id}
                      >
                        <Stack direction="row" gap="8px" alignItems="center" justifyContent="center">
                          <Stack>{renderCreditCardIcon(brand as CardBrand)}</Stack>
                          <Stack>
                            <TruncatedText size="sm" fontWeight="bold">
                              {name}
                            </TruncatedText>
                            <Stack>
                              <Stack direction="row" alignItems="center">
                                <Paragraph color={colorTokens.textDefault} size="md">
                                  ••••
                                </Paragraph>
                                <Paragraph size="sm">{last4}</Paragraph>
                              </Stack>
                              <Paragraph size="xs">Expires {`${expMonth}/${expYear!.toString().slice(-2)}`}</Paragraph>
                            </Stack>
                          </Stack>
                        </Stack>
                      </PaymentMethodCard>{' '}
                    </Box>
                  ))}
                </MultiItemSlider>
              </SliderContainer>
              <FullscreenPaymentMethodsContainer isSplitScreen={isSplitScreen}>
                <FormControl>
                  <RadioGroup
                    defaultValue={selectedPaymentMethod}
                    value={selectedPaymentMethod}
                    onChange={(e) => onPaymentMethodSelect(e.target.value)}
                  >
                    {customerPaymentMethods.map(({ id, name, brand, last4, expMonth, expYear }, index) => (
                      <FullScreenPaymentMethod direction="row" key={index} justifyContent="space-between">
                        <Stack direction="row" gap="16px" alignItems="center">
                          <Stack>{renderCreditCardIcon(brand as CardBrand)}</Stack>
                          <Stack>
                            <TruncatedText size="sm" fontWeight="bold">
                              {name}
                            </TruncatedText>
                            <Stack>
                              <Stack direction="row" gap="4px" alignItems="center">
                                <Paragraph color={colorTokens.textDefault} size="md">
                                  •••• •••• ••••
                                </Paragraph>
                                <Paragraph size="sm">{last4}</Paragraph>
                              </Stack>
                              <Paragraph size="sm">Expires {`${expMonth}/${expYear!.toString().slice(-2)}`}</Paragraph>
                            </Stack>
                          </Stack>
                        </Stack>
                        <StyledFormControlLabel value={id} control={<StyledRadio />} label="" />
                      </FullScreenPaymentMethod>
                    ))}
                  </RadioGroup>
                </FormControl>
              </FullscreenPaymentMethodsContainer>
            </Stack>
          ) : (
            <Stack height="100px" justifyContent="center" alignItems="center">
              <Paragraph size="md">No saved credit cards</Paragraph>
            </Stack>
          )}
        </Stack>
      </Box>

      <Box width="358px" display="flex" justifyContent="center" alignItems="center" margin="16px auto">
        <OutlineButton fullWidth size="large" onClick={handleAfterPayButtonClick} loading={afterPayButtonClicked}>
          <Box display="flex" justifyContent="center" marginRight={'8px'}>
            <AfterPayIcon></AfterPayIcon>
          </Box>
          Use Afterpay
        </OutlineButton>
      </Box>

      {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity="error"
            onClose={() => {
              setOpenSnackbar(defaultSnackbarStatus);
            }}
            description={openSnackbar.description}
          />
        </>
      )}
    </ThemeProvider>
  );
};

export default PaymentMethods;

// Styled components remain the same

const FullscreenPaymentMethodsContainer = styled(Stack)<{ isSplitScreen: boolean }>(({ isSplitScreen }) => ({
  display: 'flex',
  ...(isSplitScreen && {
    display: 'none'
  })
}));

const SliderContainer = styled(Stack)<{ isSplitScreen: boolean }>(({ isSplitScreen }) => ({
  display: 'none',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      display: 'flex',
    }
  })
}));

const PaymentMethodCard = styled(CustomCard)<{ disabled?: boolean }>(({ disabled }) => ({
  boxSizing: 'border-box',
  height: "79px",
  width: "176px"
  // boxShadow: disabled ? 'none' : 'inherit'
}));

const FullScreenPaymentMethod = styled(Stack)(() => ({
  padding: '8px 16px',
  borderBottom: `1px solid ${colorTokens.borderDefault}`
}));

const TruncatedText = styled(Paragraph)(() => ({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '91px'
}));

const StyledFormControlLabel = styled(FormControlLabel)(() => ({
  margin: '0'
}));

const StyledRadio = styled(Radio)(() => ({
  ['&.Mui-checked']: {
    color: colorTokens.iconPrimary
  }
}));
