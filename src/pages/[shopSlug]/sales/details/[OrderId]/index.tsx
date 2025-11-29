import React, { createContext, useContext, useEffect, useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { useRouter } from 'next/router';
import NewOrderLayout from '@/layouts/NewOrderlayout';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toGidString } from '@/api/types';
import { useShopOrder } from '@/api/orders';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import ProgressSpinner from '@/components/ProgressSpinner';
import Accordian from '@/components/Accordian/Accordian';
import PickupProducts from '@/components/products/PickupProducts';
import PickupOrderDetails from '@/components/orders/PickupOrderDetails';
import OrderNumberHeader from '@/components/orders/OrderNumberHeader';
import { colors } from '@/theme/colors';
import CancelItems from '@/components/orders/CancelItemsMenu';
import BottomSheet from '@/components/Dialogs/BottomSheet';
import { FulfilmentStatus, PackageStatus, ShopOrderStatus } from '@/api/index';
import { SnackbarStatus } from '../../../../../components/forms/ShippingForm';
import SnackbarComponent from '../../../../../componentsV2/snackbars/Snackbar';
import PickedProducts from '../../../../../components/products/PickedProducts';
import ContainedButton from '../../../../../componentsV2/buttons/ContainedButton';
import CustomCard from '../../../../../components/cards/Card';
import OutlineButton from '../../../../../componentsV2/buttons/OutlineButton';
import SelectPackage from '../../../../../components/orders/cards/SelectPackage';
import ShipmentDetails from '../../../../../components/orders/ShipmentDetails';
import { usePrintPackingSlipMutation } from '@/api/index';

type CancelContextType = {
  CancelMenuopen: boolean;
  setCancelMenuOpen: (value: boolean) => void;
};

const CancelContext = createContext<CancelContextType>({
  CancelMenuopen: false,
  setCancelMenuOpen: () => {}
});

const AdminShopNewOrderPage: Page = () => {
  const { query, push } = useRouter();
  const { shopOrder, referenceNumber, loading, refetch } = useShopOrder(toGidString('id', query.OrderId as string));
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const [isPrintingPackingSlip, setIsPrintingPackingSlip] = useState(false);

  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { CancelMenuopen, setCancelMenuOpen } = useContext(CancelContext);
  const [pickItems, setPickItems] = useState<boolean>(false);
  const [printPackingSlip] = usePrintPackingSlipMutation();

  useEffect(() => {
    if (query.OrderId) {
      refetch();
    }
  }, [query.OrderId, refetch]);

  let title = `ITEMS (${
    shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) || '0'
  })`;

  switch (shopOrder?.status) {
    case ShopOrderStatus.CANCELED:
      title = 'CANCELED ITEMS';
      break;
    case ShopOrderStatus.OPEN:
    case ShopOrderStatus.IN_PROGRESS:
      title = ` ITEMS (${
        shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) || '0'
      })`;
      break;
    case ShopOrderStatus.FULFILLED:
      title = `FULFILLED ITEMS (${
        shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) || '0'
      })`;
      break;
    case ShopOrderStatus.PICKED:
      title = 'PICKED ITEMS';
      break;
    case ShopOrderStatus.PACKED:
      title = 'PACKED ITEMS';
      break;
    case ShopOrderStatus.FULFILLED_BY_SELLER:
      title = ` ITEMS (${
        shopOrder?.orderLineItems?.nodes?.reduce((total, node) => total + (node.currentQuantity || 0), 0) || '0'
      })`;
  }

  const onCloseSheet = () => {
    setPickItems(false);
    setOpenBottomSheet(false);
  };

  useEffect(() => {
    if (query?.Pick === 'success') {
      setOpenSnackbar({
        description: 'Picking Progress has been saved',
        open: true
      });
      setTimeout(() => {
        push(`/${query.shopSlug}/sales/details/${query.OrderId}`);
      }, 5000);
    }
  }, [query?.Pick]);

  const handleContinuePacking = () => {
    const filteredOrderPackages = shopOrder?.orderPackages?.nodes?.filter(
      (node) => node.status !== PackageStatus.REFUNDED && node.status !== PackageStatus.READY_TO_SHIP
    );

    if (filteredOrderPackages && filteredOrderPackages.length > 0) {
      push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
    } else {
      //setOpenBottomSheet(true);
      refetch();
      push(`/${query.shopSlug}/sales/details/${query.OrderId}/select-package`);
    }
  };

  const handlePrintPackingSlip = async () => {
    if (shopOrder && shopOrder.id) {
      setIsPrintingPackingSlip(true);
      try {
        const response = await printPackingSlip({
          variables: {
            input: {
              shopOrderId: shopOrder.id
            }
          }
        });

        const packingSlipUrl = response.data?.printPackingSlip?.shopOrder?.packingSlipUrl;

        if (packingSlipUrl) {
          try {
            const { default: print } = await import('print-js');
            const pdfResponse = await fetch(`/api/shippo-label?url=${encodeURIComponent(packingSlipUrl)}`);
            const blob = await pdfResponse.blob();
            const pdfUrl = URL.createObjectURL(blob);

            print({
              printable: pdfUrl,
              type: 'pdf',
              onError: (error) => {
                window.open(pdfUrl, '_blank');
              },
              onLoadingStart: () => console.info('Loading Packing Slip PDF...'),
              onLoadingEnd: async () => {
                console.info('Packing Slip PDF file loaded.');
                URL.revokeObjectURL(pdfUrl);
              }
            });
          } catch (error) {
            console.error(error);
            window.open(packingSlipUrl, '_blank');
          }
        } else {
          console.error('Packing slip URL not found in the response');
        }
      } catch (error) {
        console.error('Error printing packing slip:', error);
      } finally {
        setIsPrintingPackingSlip(false);
      }
    }
  };

  return (
    <>
      {!loading && <OrderNumberHeader>#{shopOrder?.order?.orderNumber}</OrderNumberHeader>}
      <Stack padding={'16px'} direction={'column'} spacing={'20px'}>
        {loading ? (
          <ProgressSpinner />
        ) : (
          shopOrder && (
            <>
              <PickupOrderDetails shopOrder={shopOrder} />
              {shopOrder?.orderFulfilmentlineItems?.nodes?.some(
                (node) => node.status !== FulfilmentStatus.NOT_STARTED
              ) &&
                shopOrder?.status !== ShopOrderStatus.FULFILLED && (
                  <CustomCard contentPadding="0px">
                    <Stack>
                      {(shopOrder?.orderFulfilmentlineItems?.nodes
                        ?.filter(
                          (node) => node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.PACKED
                        )
                        .reduce((total, node) => total + (node.quantity || 0), 0) || 0) > 0 && (
                        <Accordian
                          disableShadow
                          data={<PickupProducts shopOrder={shopOrder} type={'UNSHIPPED'} />}
                          title={`PICKED ITEMS (${
                            shopOrder?.orderFulfilmentlineItems?.nodes
                              ?.filter(
                                (node) =>
                                  node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.PACKED
                              )
                              .reduce((total, node) => total + (node.quantity || 0), 0) || '0'
                          })`}
                        />
                      )}
                      {shopOrder?.orderFulfilmentlineItems?.nodes
                        ?.filter(
                          (node) => node.status === FulfilmentStatus.PICKED || node.status === FulfilmentStatus.PACKED
                        )
                        .reduce((total, node) => total + (node.quantity || 0), 0) > 0 &&
                        shopOrder?.orderFulfilmentlineItems?.nodes
                          ?.filter((node) => node.status === FulfilmentStatus.NOT_STARTED)
                          .reduce((total, node) => total + (node.quantity || 0), 0) > 0 && (
                          <Box ml={'16px'} mr={'16px'}>
                            <Divider />
                          </Box>
                        )}
                      {(shopOrder?.orderFulfilmentlineItems?.nodes
                        ?.filter((node) => node.status === FulfilmentStatus.NOT_STARTED)
                        .reduce((total, node) => total + (node.quantity || 0), 0) || 0) > 0 && (
                        <>
                          {/* <Box ml={'16px'} mr={'16px'}>
                            <Divider />
                          </Box> */}
                          <Accordian
                            disableShadow
                            data={<PickupProducts shopOrder={shopOrder} type={'UNPICKED'} />}
                            title={`UNPICKED ITEMS (${
                              shopOrder?.orderFulfilmentlineItems?.nodes
                                ?.filter((node) => node.status === FulfilmentStatus.NOT_STARTED)
                                .reduce((total, node) => total + (node.quantity || 0), 0) || '0'
                            })`}
                            titleColor={colors.red500}
                          />
                        </>
                      )}
                      {shopOrder.status !== ShopOrderStatus.FULFILLED_BY_SELLER &&
                        shopOrder.status !== ShopOrderStatus.CANCELED &&
                        shopOrder.status !== ShopOrderStatus.DELIVERED && (
                          <Box p="0px 16px 16px 16px">
                            <ContainedButton
                              fullWidth
                              size="large"
                              onClick={() => {
                                setPickItems(true);
                                shopOrder.status == ShopOrderStatus.PICKED
                                  ? handleContinuePacking()
                                  : push(`/${query.shopSlug}/sales/details/${query.OrderId}/pickitems`);
                              }}
                              loading={pickItems}
                            >
                              {shopOrder.status === ShopOrderStatus.PICKED ? 'Continue to Packing' : 'Fulfill Order'}
                            </ContainedButton>

                            {!shopOrder?.orderPackages?.nodes?.some((pkg) => pkg.shippingLabelUrl) && (
                              <Box mt={2}>
                                <OutlineButton
                                  fullWidth
                                  size="large"
                                  onClick={handlePrintPackingSlip}
                                  loading={isPrintingPackingSlip}
                                >
                                  Print Packing Slip
                                </OutlineButton>
                              </Box>
                            )}
                          </Box>
                        )}
                    </Stack>
                  </CustomCard>
                )}

              <CustomCard contentPadding="0px">
                <Stack>
                  {(shopOrder?.orderFulfilmentlineItems?.nodes
                    ?.filter((node) => node.status !== 'PICKED')
                    .reduce((total, node) => total + (node.quantity || 0), 0) || 0) > 0 &&
                    shopOrder?.status === ShopOrderStatus.OPEN && (
                      <>
                        <Accordian
                          disableShadow
                          data={<PickupProducts shopOrder={shopOrder} type={'UNPICKED'} />}
                          title={'ITEMS'}
                          border={'none'}
                        />

                        <Box p="0px 16px 16px 16px">
                          <ContainedButton
                            fullWidth
                            size="large"
                            onClick={() => {
                              setPickItems(true);
                              push(`/${query.shopSlug}/sales/details/${query.OrderId}/pickitems`);
                            }}
                            loading={pickItems}
                          >
                            Fulfill Order
                          </ContainedButton>

                          {!shopOrder?.orderPackages?.nodes?.some((pkg) => pkg.shippingLabelUrl) && (
                            <Box mt={2}>
                              <OutlineButton
                                fullWidth
                                size="large"
                                onClick={handlePrintPackingSlip}
                                loading={isPrintingPackingSlip}
                              >
                                Print Packing Slip
                              </OutlineButton>
                            </Box>
                          )}
                        </Box>
                      </>
                    )}
                  {(shopOrder.status === ShopOrderStatus.PARTIALLY_PICKED ||
                    shopOrder.status === ShopOrderStatus.PICKED ||
                    shopOrder.status === ShopOrderStatus.PARTIALLY_SHIPPED ||
                    shopOrder.status === ShopOrderStatus.FULFILLED) && (
                    <>
                      {shopOrder?.orderPackages?.nodes?.some((pkg) => pkg.shippingLabelUrl) && (
                        <ShipmentDetails shopOrder={shopOrder} />
                      )}
                    </>
                  )}
                </Stack>
              </CustomCard>

              {!shopOrder?.orderShipments?.nodes?.[0]?.destinationAddress && shopOrder.orderLineItems && (
                <Accordian data={<PickedProducts shopOrder={shopOrder} />} title={title} />
              )}
              {shopOrder?.status === ShopOrderStatus.FULFILLED_BY_SELLER && (
                <Accordian data={<PickedProducts shopOrder={shopOrder} />} title={title} />
              )}

              <BottomSheet
                topbar={false}
                onClose={() => setCancelMenuOpen(false)}
                open={shopOrder ? CancelMenuopen : false}
                styles={{
                  top: '42vh',
                  height: '170px',
                  borderRadius: '20px 20px 0 0',
                  backgroundColor: colors.white
                }}
                bodyColor={colors.white}
                children={
                  shopOrder && (
                    <CancelItems
                      setCancelMenuOpen={setCancelMenuOpen}
                      order={shopOrder}
                      refnumber={shopOrder?.order?.orderNumber}
                      refetch={refetch}
                    />
                  )
                }
              />
              <SelectPackage
                openBottomSheet={openBottomSheet}
                setOpenBottomSheet={setOpenBottomSheet}
                onClosesheet={onCloseSheet}
              />
              {openSnackbar.open && (
                <>
                  <SnackbarComponent
                    margin="70px 16px 0px 16px"
                    open={openSnackbar.open}
                    autoHideDuration={6000}
                    severity="success"
                    onClose={() => {
                      setOpenSnackbar(defaultSnackbarStatus);
                    }}
                    description={openSnackbar.description}
                  />
                </>
              )}
            </>
          )
        )}
      </Stack>
    </>
  );
};

AdminShopNewOrderPage.layout = (props) => {
  const { query, push,back } = useRouter();
  const [CancelMenuopen, setCancelMenuOpen] = useState<boolean>(false);
  const { shopOrder } = useShopOrder(toGidString('ShopOrder', query.OrderId as string));

  return (
    <CancelContext.Provider
      value={{
        CancelMenuopen,
        setCancelMenuOpen
      }}
    >
      <NewOrderLayout
        title="Order Details"
        onClose={() =>  back()}
        isMenuEnabled={shopOrder?.status !== ShopOrderStatus.CANCELED}
        handleMenu={() => setCancelMenuOpen(true)}
        {...props}
        Icon={<ArrowBackIcon />}
      />
    </CancelContext.Provider>
  );
};

export default AdminShopNewOrderPage;

export const getServerSideProps = withShopAdminLayout();
