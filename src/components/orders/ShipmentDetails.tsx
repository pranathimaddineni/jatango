import React, { FC, useState } from 'react';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CustomCard from '../cards/Card';
import {
  PackageStatus,
  ShopOrderDetailsFragment,
  useDeletePackage,
  usePrintPackagePackingSlipMutation,
  useShopOrderQuery
} from '@/api/index';
import { colorTokens } from '../../theme/color-tokens';
import OutlineButton from '../../componentsV2/buttons/OutlineButton';
import UspsLogo from '../../img/usps.svg';
import { styled } from '@mui/material/styles';
import AlertDialog from '../../components/Dialogs/AlertDialog';
import { Paragraph } from '../../theme/text-variants';
import { useShopOrder } from '@/api/index';
import Accordian from '../Accordian/Accordian';
import ShippedProducts from '../products/ShippedProducts';
import { colors } from '../../theme/colors';
import { useRouter } from 'next/router';

import BoxIcon from '../../img/box.svg';
import FeedIcon from '../../img/feed.svg';
import { PDFDocument } from 'pdf-lib';

import ThreeDotIcon from '../../img/ThreeDotMenu.svg';
import PackageOptionsBottomSheet from '../PackageOptionsBottomSheet';
import Link from 'next/link';

export type deleteStatus = {
  description: string;
  open: boolean;
  body?: string[];
  type?: string;
  orderPackageId?: string;
};

const defaultDeleteStatus: deleteStatus = {
  description: '',
  open: false
};

interface ShipmentDetailsProps {
  shopOrder: ShopOrderDetailsFragment;
}

const ShipmentDetails: FC<ShipmentDetailsProps> = ({ shopOrder }) => {
  const [printPackagePackingSlip] = usePrintPackagePackingSlipMutation();
  const [open, setOpen] = useState<deleteStatus>(defaultDeleteStatus);
  const [deletePackage] = useDeletePackage();
  const [isLoading, setIsLoading] = useState(false);
  const [isPrintingShippingLabels, setIsPrintingShippingLabels] = useState(false);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<any | null>(null);
  const [isPrintingMultiplePackingSlips, setIsPrintingMultiplePackingSlips] = useState(false);

  const { pathname } = useRouter();

  const { data: shopOrderData } = useShopOrderQuery({
    variables: {
      id: shopOrder.id
    }
  });
  const { refetch } = useShopOrder(shopOrder.id);

  const handlePrintLabel = async (shippingLabelUrl: string | null | undefined) => {
    if (shippingLabelUrl) {
      try {
        const { default: print } = await import('print-js');
        const response = await fetch(`/api/shippo-label?url=${encodeURIComponent(shippingLabelUrl)}`);
        const blob = await response.blob();
        const pdfUrl = URL.createObjectURL(blob);

        print({
          printable: pdfUrl,
          type: 'pdf',
          onError: (error) => {
            console.error(error);
            window.open(pdfUrl, '_blank');
          },
          onLoadingStart: () => console.info('Loading PDF...'),
          onLoadingEnd: async () => {
            console.info('PDF file loaded.');
            URL.revokeObjectURL(pdfUrl);
          }
        });
      } catch (error) {
        console.error(error);
        window.open(shippingLabelUrl, '_blank');
      }
    }
  };

  const handleDeleteClick = (orderPackageId: string) => {
    setOpen({
      description: 'Void Shipping Label',
      open: true,
      body: ['You are about to void a shipping label.', 'Are you sure you would like to void this shipping label?'],
      type: 'cancel',
      orderPackageId
    });
  };
  const handleCloseAlert = () => {
    setOpen(defaultDeleteStatus);
  };

  const handleAlertSubmit = async () => {
    if (shopOrder?.id && open.orderPackageId) {
      setIsLoading(true);
      try {
        await deletePackage({
          shopOrderId: shopOrder.id,
          orderPackageId: open.orderPackageId
        });
        await refetch();
      } finally {
        setIsLoading(false);
        handleCloseAlert();
      }
    }
  };

  const handleMultiplePrintLabel = async () => {
    setIsPrintingShippingLabels(true);
    try {
      const shippingLabelUrls = shopOrderData?.shopOrder?.orderPackages?.nodes
        ?.filter((orderPackage) => orderPackage.status !== PackageStatus.REFUNDED)
        ?.map((orderPackage) => orderPackage.shippingLabelUrl)
        ?.filter(Boolean) as string[];

      if (shippingLabelUrls && shippingLabelUrls.length > 0) {
        const mergedPdf = await PDFDocument.create();

        for (const shippingLabelUrl of shippingLabelUrls) {
          const response = await fetch(`/api/shippo-label?url=${encodeURIComponent(shippingLabelUrl)}`);
          if (!response.ok) continue;

          const blob = await response.blob();
          const pdfBytes = await blob.arrayBuffer();
          const pdfDoc = await PDFDocument.load(pdfBytes);
          const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
          copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfBytes = await mergedPdf.save();
        const mergedBlob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        const mergedPdfUrl = URL.createObjectURL(mergedBlob);

        const isAndroid = /android/i.test(navigator.userAgent);

        if (isAndroid) {
          const iframe = document.createElement('iframe');
          iframe.style.display = 'none';
          iframe.src = mergedPdfUrl;
          document.body.appendChild(iframe);
          iframe.contentWindow?.print();
          setTimeout(() => {
            document.body.removeChild(iframe);
            URL.revokeObjectURL(mergedPdfUrl);
          }, 2000);
        } else {
          const { default: print } = await import('print-js');
          print({
            printable: mergedPdfUrl,
            type: 'pdf',
            onLoadingEnd: () => URL.revokeObjectURL(mergedPdfUrl)
          });
        }
      }
    } catch (error) {
      console.error('Error printing multiple labels:', error);
    } finally {
      setIsPrintingShippingLabels(false);
    }
  };

  const handleOpenBottomSheet = (orderPackage: any) => {
    setSelectedPackage(orderPackage);
    setIsBottomSheetOpen(true);
  };

  const handleVoidLabel = () => {
    if (selectedPackage) {
      handleDeleteClick(selectedPackage.id);
    }
    setIsBottomSheetOpen(false);
  };

  const handlePrintIndividualLabel = () => {
    if (selectedPackage) {
      handlePrintLabel(selectedPackage.shippingLabelUrl);
    }
    setIsBottomSheetOpen(false);
  };

  const handlePrintIndividualPackingSlip = async () => {
    if (shopOrder && shopOrder.id) {
      try {
        const response = await printPackagePackingSlip({
          variables: {
            input: {
              shopOrderId: shopOrder.id,
              orderPackageId: selectedPackage.id
            }
          }
        });
        const packagePackingSlipUrl = response.data?.printPackagePackingSlip?.orderPackage?.packingSlipUrl;

        if (packagePackingSlipUrl) {
          try {
            const { default: print } = await import('print-js');
            const pdfResponse = await fetch(`/api/shippo-label?url=${encodeURIComponent(packagePackingSlipUrl)}`);
            const blob = await pdfResponse.blob();
            const pdfUrl = URL.createObjectURL(blob);

            print({
              printable: pdfUrl,
              type: 'pdf',
              onError: (error) => {
                console.error(error);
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
            window.open(packagePackingSlipUrl, '_blank');
          }
        }
      } catch (error) {
        console.error('Error printing packing slip:', error);
      }
    }
  };
  const handlePrintMultiplePackingSlip = async () => {
    if (shopOrder && shopOrder.id) {
      setIsPrintingMultiplePackingSlips(true);
      try {
        const mergedPdf = await PDFDocument.create();

        for (const orderPackage of shopOrderData?.shopOrder?.orderPackages?.nodes || []) {
          if (orderPackage.status !== PackageStatus.REFUNDED) {
            const response = await printPackagePackingSlip({
              variables: {
                input: {
                  shopOrderId: shopOrder.id,
                  orderPackageId: orderPackage.id
                }
              }
            });
            const packagePackingSlipUrl = response.data?.printPackagePackingSlip?.orderPackage?.packingSlipUrl;

            if (packagePackingSlipUrl) {
              const pdfResponse = await fetch(`/api/shippo-label?url=${encodeURIComponent(packagePackingSlipUrl)}`);
              const blob = await pdfResponse.blob();
              const pdfBytes = await blob.arrayBuffer();

              const pdfDoc = await PDFDocument.load(pdfBytes);
              const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
              copiedPages.forEach((page) => mergedPdf.addPage(page));
            }
          }
        }

        const mergedPdfBytes = await mergedPdf.save();
        const mergedBlob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        const mergedPdfUrl = URL.createObjectURL(mergedBlob);

        const isAndroid = /android/i.test(navigator.userAgent);

        if (isAndroid) {
          const iframe = document.createElement('iframe');
          iframe.style.display = 'none';
          iframe.src = mergedPdfUrl;
          document.body.appendChild(iframe);
          iframe.contentWindow?.print();
          setTimeout(() => {
            document.body.removeChild(iframe);
            URL.revokeObjectURL(mergedPdfUrl);
          }, 2000);
        } else {
          const { default: print } = await import('print-js');
          print({
            printable: mergedPdfUrl,
            type: 'pdf',
            onLoadingEnd: () => {
              URL.revokeObjectURL(mergedPdfUrl);
            }
          });
        }
      } catch (error) {
        console.error('Error printing multiple packing slips:', error);
      } finally {
        setIsPrintingMultiplePackingSlips(false);
      }
    }
  };

  return (
    <Stack direction="column" spacing={2}>
      <CustomCard>
        <Paragraph size="md" variant="overline" fontWeight={'semibold'} color={colors.black}>
          SHIPMENT INFORMATION
        </Paragraph>
        {shopOrderData?.shopOrder?.orderPackages?.nodes
          ?.filter((orderPackage) => orderPackage.status !== PackageStatus.REFUNDED)
          .map((orderPackage, index) => (
            <Box key={orderPackage.id}>
              <Box >
                <Box display={'flex'} flexDirection={'row'} justifyContent={'space-between'}>
                  <Box pt={2}>
                    <PackageHeading variant="h6">Package #{index + 1}</PackageHeading>
                  </Box>
                  {orderPackage.status !== PackageStatus.IN_TRANSIT && orderPackage.status !== PackageStatus.DELIVERED && (
                    <IconButton onClick={() => handleOpenBottomSheet(orderPackage)}>
                      <ThreeDotIcon />
                    </IconButton>
                  )}
                </Box>

                <StatusContainer>
                  <Stack direction="column" spacing={0}>
                    <Paragraph
                      size="md"
                      color={
                        orderPackage.status === PackageStatus.READY_TO_SHIP
                          ? colorTokens.textAccent
                          : colorTokens.textLink
                      }
                      fontWeight={'bold'}
                    >
                      {orderPackage.status
                        ? orderPackage.status
                            .replace(/_/g, ' ')
                            .toLowerCase()
                            .replace(/\b\w/g, (l) => l.toUpperCase())
                        : 'Unknown'}
                    </Paragraph>
                    <Paragraph size="md" color={colorTokens.textDefault}>
                      {orderPackage.estimatedDeliveryDate
                        ? new Date(orderPackage.estimatedDeliveryDate).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric'
                          })
                        : '-'}
                    </Paragraph>
                  </Stack>
                  <CarrierContainer>
                    <Stack direction="column" paddingRight={'8px'}>
                      <Paragraph size="md" fontWeight={'bold'} color={colorTokens.textDefault}>
                        Carrier
                      </Paragraph>
                      <Paragraph size="sm">USPS</Paragraph>
                    </Stack>
                    <UspsLogo />
                  </CarrierContainer>
                </StatusContainer>

                <PackageContainer>
                  <Box mt={2}>
                    <Paragraph size={'sm'}>Tracking #</Paragraph>
                    <TrackingIdText
                      target="_blank"
                      rel='noreferrer'
                      href={
                        orderPackage.shipmentTrackingId
                          ? `https://tools.usps.com/go/TrackConfirmAction?tLabels=${orderPackage.shipmentTrackingId}`
                          : pathname
                      }
                    >
                      {orderPackage.shipmentTrackingId || '-'}
                    </TrackingIdText>
                  </Box>
                </PackageContainer>
                <AccordionContainer>
                  <Accordian
                    disableShadow
                    data={
                      <ShippedProducts
                        shopOrder={shopOrder}
                        items={
                          orderPackage.orderFulfilmentLineItems?.map((item) => ({
                            ...item,
                            clone: () => ({ ...item })
                          })) || []
                        }
                      />
                    }
                    title={'PACKAGE ITEMS'}
                  />
                </AccordionContainer>
              </Box>
              <Box >
                <Divider />
              </Box>
            </Box>
          ))}{' '}
        <Box mt={2}>
          {' '}
          <OutlineButton fullWidth size="large" onClick={handleMultiplePrintLabel} loading={isPrintingShippingLabels}>
            <Box mt={1} mr={'12px'}>
              <BoxIcon />
            </Box>
            Print Shipping Labels
          </OutlineButton>
        </Box>
        <Box mt={2}>
          <OutlineButton
            fullWidth
            size="large"
            onClick={handlePrintMultiplePackingSlip}
            loading={isPrintingMultiplePackingSlips}
          >
            <Box mt={1} mr={'12px'}>
              <FeedIcon />
            </Box>
            Print Packing Slips
          </OutlineButton>
        </Box>
      </CustomCard>

      <AlertDialog
        heading={open.description}
        open={open.open}
        handleClose={handleCloseAlert}
        handleSubmit={handleAlertSubmit}
        closeButton="Cancel"
        successButton="Confirm"
        successColor={colorTokens.textAccent}
        successLoading={isLoading}
      >
        <Paragraph size="md" marginBottom="16px" color={colorTokens.textDefault}>
          {open.body?.[0]}
        </Paragraph>

        <Paragraph size="md" color={colorTokens.textDefault}>
          {open.body?.[1]}
        </Paragraph>
      </AlertDialog>
      <PackageOptionsBottomSheet
        isOpen={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        onVoidLabel={handleVoidLabel}
        onPrintLabel={handlePrintIndividualLabel}
        onPrintPackagePackingSlip={handlePrintIndividualPackingSlip}
      />
    </Stack>
  );
};

export default ShipmentDetails;

const StatusContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const CarrierContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center'
}));

const PackageContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}));

const AccordionContainer = styled(Box)(({ theme }) => ({
  overflow: 'hidden',
  boxShadow: 'none',
  marginLeft: theme.spacing(-2)
}));

const PackageHeading = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  color: colorTokens.textDefault
}));

const TrackingIdText = styled(Link)(() => ({
  color: `${colorTokens.textPrimary} !important`,
  textDecoration: 'none',
  fontSize: '16px',
  lineHeight: '24px',
  fontFamily: 'Inter'
}));
