import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import React, { useEffect, useState } from 'react';
import TextButton from '@/componentsV2/buttons/TextButton';
import { Heading, Overline, Paragraph } from '@/theme/text-variants';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { colorTokens } from '@/theme/color-tokens';
import OutlineIconButton from '@/componentsV2/buttons/IconButtons/OutlineIconButton';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useCheckout, useShopBySlug, useUpdateCheckout, useViewerCustomer } from '@/api';
import CustomCard from '@/components/cards/Card';
import { useRouter } from 'next/router';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';
import SwitchButton from '../../../../../../../componentsV2/buttons/SwitchButton';
import { useSelectCheckoutShipmentShippingRate } from '@/api';
import MultiItemSlider from '../../../../../../../componentsV2/slider/MultiItemSlider';
import { SpliScreenBreakPoints } from '../../../../../../../MetaData';
import { useSplitScreen } from '../../../../../../../lib';

const theme = createTheme({});

const ShippingDetails = () => {
  const { customerAddresses, loading: loadingCustomer, fetchMore } = useViewerCustomer();

  const router = useRouter();
  const { checkout, loading: loadingInitialCheckoutInfo } = useCheckout(router.query.id as string);
  const { shop } = useShopBySlug(router?.query?.shopSlug as string);
  const [updateCheckout, { loading: updatingCheckout }] = useUpdateCheckout();
  const [selectCheckoutShipmentRate, { loading: updatingCheckoutShipmentRate }] =
    useSelectCheckoutShipmentShippingRate();

  const defaultSelectedShippingRate =
    checkout?.checkoutShipments?.edges?.[0]?.node?.selectedCheckoutShippingRate?.shippingMethod?.name;

  const shippingRates = checkout?.checkoutShipments?.edges?.map((edge) => edge.node.checkoutShippingRates);

  const localPickupEdge = shippingRates?.[0]?.edges?.find((edge) => edge.node.shippingMethod.name === 'Local Pickup');

  const localPickupMethod = localPickupEdge
    ? {
        ...localPickupEdge.node.shippingMethod,
        shipmentId: localPickupEdge.node.checkoutShipmentId,
        rateId: localPickupEdge.node.id
      }
    : null;

  const standardShippingEdge = shippingRates?.[0]?.edges?.find(
    (edge) => edge.node.shippingMethod.name !== 'Local Pickup'
  );

  const standardShippingMethod = standardShippingEdge
    ? {
        ...standardShippingEdge.node.shippingMethod,
        shipmentId: standardShippingEdge.node.checkoutShipmentId,
        rateId: standardShippingEdge.node.id
      }
    : null;

  const [localPickup, setLocalPickup] = useState(defaultSelectedShippingRate === 'Local Pickup');
  const [selectedAddress, setSelectedAddress] = useState(checkout?.shippingCustomerAddressId);
  const [routingBack, setRoutingBack] = useState(false);
  const [backButtonClicked, setBackButtonClicked] = useState(false);
  const [addressButtonClicked, setAddressButtonclicked] = useState(false);
  const isSplitScreen = useSplitScreen();

  const updateShippingRate = async (localPickup: boolean) => {
    const res = await selectCheckoutShipmentRate({
      checkoutId: checkout?.id as string,
      checkoutShipmentId: localPickup
        ? (localPickupMethod?.shipmentId as string)
        : (standardShippingMethod?.shipmentId as string),
      checkoutShippingRateId: localPickup
        ? (localPickupMethod?.rateId as string)
        : (standardShippingMethod?.rateId as string)
    });

    if (!res.errors && res.checkout?.id) {
      router.push(
        `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout?id=${router.query.id}${
          localPickup ? '&updated=localPickup' : ''
        }`
      );
    }
  };

  useEffect(() => {
    router.events.on('routeChangeStart', () => {
      setRoutingBack(true);
    });
  }, [router]);

  useEffect(() => {
    setSelectedAddress(checkout?.shippingCustomerAddressId);
  }, [checkout?.shippingCustomerAddressId]);

  const onAddressSelect = async (addressId: string) => {
    const { checkout: updatedCheckout, errors } = await updateCheckout({
      checkoutId: checkout?.id!,
      shippingCustomerAddressId: addressId,
      billingCustomerAddressId: checkout?.billingCustomerAddressId ? null : addressId
    });

    setSelectedAddress(updatedCheckout?.shippingCustomerAddressId);

    router.push(
      `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout?id=${router.query.id}&updated=address`
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay
        isSplitScreen={isSplitScreen}
        open={
          (updatingCheckout || routingBack || loadingCustomer || loadingInitialCheckoutInfo) &&
          !backButtonClicked &&
          !addressButtonClicked
        }
        loadingText={
          updatingCheckout
            ? 'Updating Shipping Address...'
            : loadingCustomer || loadingInitialCheckoutInfo || updatingCheckoutShipmentRate
            ? 'Loading...'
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
              Shipping Details
            </Stack>
          </Heading>
        </Stack>
      </Box>
      <Stack>
        <Stack direction="row" alignItems="center" justifyContent="space-between" p="8px 16px">
          <Overline size="sm">ADDRESSES</Overline>
          <OutlineIconButton
            loading={addressButtonClicked}
            onClick={() => {
              setAddressButtonclicked(true);
              router.push(
                `/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout/shipping-details/new?id=${router.query.id}`
              );
            }}
          >
            <AddRoundedIcon />
          </OutlineIconButton>
        </Stack>
        <Stack>
          {customerAddresses?.length > 0 ? (
            <Stack overflow="hidden">
              {/* <Slider carouselSettings={carouselSettings}>
                {customerAddresses.map(
                  ({ id, address: { name, line1, line2, cityLocality, stateProvince, postalCode } }, index) => (
                    <Box
                      key={index}
                      onClick={() => {
                        if (!localPickup) {
                          onAddressSelect(id);
                        }
                      }}
                    >
                      <AddressCard
                        disabled={localPickup}
                        disableShadow={localPickup}
                        border={localPickup ? `1px solid ${colorTokens.borderDefault}` : 'inherit'}
                        margin={`0 0 0 16px`}
                        contentPadding="8px 16px"
                        selected={!localPickup && selectedAddress === id}
                      >
                        <Box>
                          <TruncatedText size="sm" fontWeight="bold">
                            {name}
                          </TruncatedText>
                          <TruncatedText size="sm">{`${line1} ${line2 ?? ''}`}</TruncatedText>
                          <TruncatedText size="sm">{`${cityLocality}, ${stateProvince} ${postalCode}`}</TruncatedText>
                        </Box>
                      </AddressCard>{' '}
                    </Box>
                  )
                )}
              </Slider> */}
              <SliderContainer isSplitScreen={isSplitScreen}>
                <MultiItemSlider slidesToShow={2} slidesToScroll={1} gap={16} padding={16}>
                  {customerAddresses.map(
                    ({ id, address: { name, line1, line2, cityLocality, stateProvince, postalCode } }, index) => (
                      <Box
                        key={index}
                        onClick={() => {
                          if (!localPickup) {
                            onAddressSelect(id);
                          }
                        }}
                      >
                        <AddressCard
                          disabled={localPickup}
                          disableShadow={localPickup}
                          border={localPickup ? `1px solid ${colorTokens.borderDefault}` : 'inherit'}
                          // margin={`0 0 0 16px`}
                          // contentPadding="8px 16px"
                          selected={!localPickup && selectedAddress === id}
                        >
                          <TruncatedText size="sm" fontWeight="bold">
                            {name}
                          </TruncatedText>
                          <TruncatedText size="sm">{`${line1} ${line2 ?? ''}`}</TruncatedText>
                          <TruncatedText size="sm">{`${cityLocality}, ${stateProvince} ${postalCode}`}</TruncatedText>
                        </AddressCard>{' '}
                      </Box>
                    )
                  )}
                </MultiItemSlider>
              </SliderContainer>
              <FullscreenAddressesContainer isSplitScreen={isSplitScreen}>
                <FormControl>
                  <RadioGroup
                    defaultValue={!localPickup ? selectedAddress : null}
                    value={!localPickup ? selectedAddress : null}
                    onChange={(e) => onAddressSelect(e.target.value)}
                  >
                    {customerAddresses.map(
                      ({ id, address: { name, line1, line2, cityLocality, stateProvince, postalCode } }, index) => (
                        <FullScreenAddress direction="row" key={index} justifyContent="space-between">
                          <Stack>
                            <TruncatedText size="sm" fontWeight="bold">
                              {name}
                            </TruncatedText>
                            <TruncatedText size="sm">{`${line1} ${line2 ?? ''}`}</TruncatedText>
                            <TruncatedText size="sm">{`${cityLocality}, ${stateProvince} ${postalCode}`}</TruncatedText>
                          </Stack>
                          <StyledFormControlLabel
                            value={id}
                            disabled={localPickup}
                            control={<StyledRadio />}
                            label=""
                          />
                        </FullScreenAddress>
                      )
                    )}
                  </RadioGroup>
                </FormControl>
              </FullscreenAddressesContainer>
            </Stack>
          ) : (
            <Stack height="100px" justifyContent="center" alignItems="center">
              <Paragraph size="md">No saved addresses</Paragraph>
            </Stack>
          )}
        </Stack>
        {localPickupMethod && (
          <Stack p="16px">
            <Stack direction="row" gap="8px">
              <SwitchButton
                checked={localPickup}
                onChange={() => {
                  setLocalPickup((prev) => {
                    updateShippingRate(!prev);
                    return !prev;
                  });
                }}
              />
              <Paragraph size="md">Local Pickup</Paragraph>
            </Stack>
            <Paragraph size="xs">By selecting this option you are agreeing to pick up your order in-person.</Paragraph>
          </Stack>
        )}
      </Stack>
    </ThemeProvider>
  );
};

export default ShippingDetails;

const FullscreenAddressesContainer = styled(Stack)<{ isSplitScreen: boolean }>(({isSplitScreen}) => ({
  display: 'flex',
  ...(isSplitScreen && {
    display: "none"
  })
}));

const SliderContainer = styled(Stack)<{ isSplitScreen: boolean }>(({ isSplitScreen }) => ({
  display: 'none',
  ...(isSplitScreen && {
    [`@media (max-height: ${SpliScreenBreakPoints.STANDARD})`]: {
      display: 'flex'
    }
  })
}));

const AddressCard = styled(CustomCard)<{ disabled?: boolean }>(({ disabled }) => ({
  boxSizing: 'border-box',
  minHeight: '100px',
  maxHeight: '412px',
  textAlign: 'left'
}));

const FullScreenAddress = styled(Stack)(() => ({
  padding: '8px 16px',
  borderBottom: `1px solid ${colorTokens.borderDefault}`
}));

const TruncatedText = styled(Paragraph)(() => ({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '208px'
}));

const StyledFormControlLabel = styled(FormControlLabel)(() => ({
  margin: '0'
}));

const StyledRadio = styled(Radio)(() => ({
  ['&.Mui-checked']: {
    color: colorTokens.iconPrimary
  }
}));
