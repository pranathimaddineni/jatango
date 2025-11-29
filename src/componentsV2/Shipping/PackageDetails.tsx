import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import React, { FC, useState } from 'react';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';
import { Paragraph } from '../../theme/text-variants';
import CustomCard from '../../components/cards/Card';
import ContainedButton from '../buttons/ContainedButton';
import OutlineButton from '../buttons/OutlineButton';
import { useRouter } from 'next/router';
import LocalPrintshopOutlinedIcon from '@mui/icons-material/LocalPrintshopOutlined';
import SaveIcon from '../../img/save.svg';
import { getId, ShopOrderDetailsFragment, usePurchaseShippingLabel } from '../../api';
import { PDFDocument } from 'pdf-lib';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';

interface PackageDetailsProps {
  packages: any[];
  shopOrder: ShopOrderDetailsFragment;
}

const PackageDetails: FC<PackageDetailsProps> = ({ packages, shopOrder }) => {
  const { push, query } = useRouter();
  const [saveLoading, setSaveLoading] = useState(false);
  const [printLoading, setPrintLoading] = useState(false);
  const [purchaseShippingLabel] = usePurchaseShippingLabel();
  const totalShippingLabelPrice = packages
    .reduce((accumulator, currentPackage) => accumulator + (Number(currentPackage.amount) || 0), 0)
    .toFixed(2);

    const totalShippingLabelFee = shopOrder?.orderPackages?.nodes
    ?.reduce(
      (accumulator, currentPackage) => accumulator + (Number(currentPackage.shippingLabelPriceMoney?.amount) || 0),
      0
    )
    .toFixed(2);
  const [openSnackbar, setOpenSnackbar] = useState({
    open: false,
    description: '',
    severity: 'success' as 'success' | 'error'
  });
  const shippingPaid = shopOrder?.orderShipments?.nodes?.[0]?.shippingPrice?.amount;
  const PayoutDifference = (Number(shippingPaid)-(Number(totalShippingLabelPrice) + Number(totalShippingLabelFee))).toFixed(2) ;
  const isNegative = Number(PayoutDifference) < 0;
  const formattedPayoutDifference =
    Number(PayoutDifference) < 0
      ? `- $${Math.abs(Number(PayoutDifference)).toFixed(2)}`
      : `$${Number(PayoutDifference).toFixed(2)}`;

  const defaultSnackbarStatus = {
    open: false,
    description: '',
    severity: 'success' as 'success' | 'error'
  };
  const handlePurchaseLabel = async (type: string) => {
    if (shopOrder?.id) {
      try {
        if (type === 'print') {
          setPrintLoading(true);
        } else {
          setSaveLoading(true);
        }
        const response = await purchaseShippingLabel({
          shopOrderId: shopOrder?.id,
          orderPackageRates:
            packages?.map((item) => ({
              packageId: item?.orderPackageId,
              rateId: item?.rateId
            })) || []
        });

        if (type === 'print') {
          setPrintLoading(true);
          const shippingLabelUrls = response?.shopOrder?.orderPackages?.nodes
            ?.map((pkg) => pkg.shippingLabelUrl)
            .filter(Boolean);

          if (shippingLabelUrls && shippingLabelUrls.length > 0) {
            const mergedPdf = await PDFDocument.create();

            for (const shippingLabelUrl of shippingLabelUrls) {
              if (shippingLabelUrl) {
                const response = await fetch(`/api/shippo-label?url=${encodeURIComponent(shippingLabelUrl)}`);
                if (!response.ok) {
                  setOpenSnackbar({
                    open: true,
                    description: `Failed to fetch PDF: ${response.status} ${response.statusText}`,
                    severity: 'error'
                  });
                  continue;
                }
                const blob = await response.blob();
                const pdfBytes = await blob.arrayBuffer();

                const pdfDoc = await PDFDocument.load(pdfBytes);
                const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
                copiedPages.forEach((page) => mergedPdf.addPage(page));
              }
            }

            const mergedPdfBytes = await mergedPdf.save();
            const mergedBlob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
            const mergedPdfUrl = URL.createObjectURL(mergedBlob);

            if (typeof window !== 'undefined') {
              const printJS = (await import('print-js')).default;
              printJS({
                printable: mergedPdfUrl,
                type: 'pdf',
                onLoadingEnd: () => {
                  URL.revokeObjectURL(mergedPdfUrl);
                  push(`/${query.shopSlug}/sales/details/${getId(shopOrder?.id)}`);
                }
              });
            }
          }
        } else {
          push(`/${query.shopSlug}/sales/details/${getId(shopOrder?.id)}`);
        }
      } catch (error) {
        setOpenSnackbar({
          open: true,
          description: 'Failed to purchase shipping label. Please try again.',
          severity: 'error'
        });
      } finally {
        setPrintLoading(false);
        setSaveLoading(false);
        }
    } else {
      setOpenSnackbar({
        open: true,
        description: 'Failed to purchase shipping label. Please try again.',
        severity: 'error'
      });
    }
  };

  const rateIds = packages?.filter((x) => x?.rateId !== undefined);

  return (
    <>
      <Box marginTop={'16px'} paddingBottom={'8px'}>
        <CustomCard contentPadding="16px">
          <Paragraph size="md" marginBottom={'16px'}>
            Shipping from
            <Paragraph size="md" component="span" fontWeight={'bold'}>
              {' '}
              {shopOrder?.orderShipments?.nodes?.[0]?.sourceAddress?.formatted || '-'}{' '}
            </Paragraph>
          </Paragraph>
          <Divider color={colors.gray500} />
          <Box marginTop={'16px'} marginBottom={'16px'}>
            {packages?.map((item, index) => {
              return (
                <Box display={'flex'} justifyContent={'space-between'} key={index}>
                  <Paragraph size="sm" color={colorTokens.textSubtle}>
                    Package #{index + 1} Label
                  </Paragraph>
                  <Paragraph size="md" fontWeight={'bold'}>
                    {item?.amount ? `$${item?.amount}` : '-'}
                  </Paragraph>
                </Box>
              );
            })}
            <Box display={'flex'} justifyContent={'space-between'}>
              <Paragraph size="sm" color={colorTokens.textSubtle}>
                {packages?.length} x Shipping Label Fee
              </Paragraph>
              <Paragraph size="md" fontWeight={'bold'}>
                {`$${totalShippingLabelFee}` || '-'}
              </Paragraph>
            </Box>
          </Box>
          <Divider color={colors.gray500} />
          <Box marginTop={'16px'} marginBottom={'16px'}>
            <Box display={'flex'} justifyContent={'space-between'}>
              <Paragraph size="xs">Shipping Paid</Paragraph>
              <Paragraph size="xs" fontWeight={'bold'}>
                ${shippingPaid}
              </Paragraph>
            </Box>
            <Box display={'flex'} justifyContent={'space-between'} marginTop={'7px'}>
              <Paragraph size="lg" fontWeight={'bold'}>
                Total Cost
              </Paragraph>
              <Paragraph size="lg" fontWeight={'bold'}>
                ${(Number(totalShippingLabelPrice) + Number(totalShippingLabelFee)).toFixed(2)  || '0.00'}
              </Paragraph>
            </Box>
            {Number(totalShippingLabelPrice) !== 0 && (
              <Box display={'flex'} justifyContent={'space-between'} marginTop={'7px'}>
                <Paragraph size="sm" color={isNegative ? colorTokens.textAlert : colorTokens?.textSuccess}>
                  Payout Difference
                </Paragraph>
                <Paragraph
                  size="sm"
                  fontWeight={'bold'}
                  color={isNegative ? colorTokens.textAlert : colorTokens?.textSuccess}
                >
                 {formattedPayoutDifference || '0.00'}
                </Paragraph>
              </Box>
            )}
          </Box>

          <Paragraph size="xs" color={colors.gray700} marginBottom={'16px'}>
            This cost will be deducted from the order shipping cost paid by the customer. Any difference between label
            cost and shipping paid will be deducted form your payout.
          </Paragraph>
          <Box display={'flex'} flexDirection={'column'} gap={'16px'}>
            <ContainedButton
              size="large"
              fullWidth
              onClick={() => handlePurchaseLabel('print')}
              loading={printLoading}
              disabled={rateIds.length !== packages?.length || packages?.length === 0 || saveLoading}
              >
              <Box marginRight={'4px'} display={'flex'} alignItems={'center'}>
                <LocalPrintshopOutlinedIcon />
              </Box>{' '}
              Confirm & Print
            </ContainedButton>
            <OutlineButton
              size="large"
              fullWidth
              onClick={() => handlePurchaseLabel('save')}
              loading={saveLoading}
              disabled={rateIds.length !== packages?.length || packages?.length === 0 || printLoading}
              >
              <Box marginRight={'4px'} display={'flex'} alignItems={'center'}>
                <SaveIcon />
              </Box>{' '}
              Confirm & Save
            </OutlineButton>
          </Box>
          <Paragraph size="xs" color={colors.gray700} textAlign={'center'} marginTop={'16px'}>
            By buying a shipping label, you are agreeing to the Jatango Shipping{' '}
            <Paragraph
              size={'xs'}
              component={'span'}
              color={colorTokens.borderSelected}
              onClick={() => push('/legal/terms')}
            >
              Terms of Service
            </Paragraph>
            .
          </Paragraph>
        </CustomCard>
      </Box>
      <SnackbarComponent
        margin="70px 16px 0px 16px"
        open={openSnackbar.open}
        autoHideDuration={6000}
        severity={openSnackbar.severity}
        onClose={() => {
          setOpenSnackbar(defaultSnackbarStatus);
        }}
        description={openSnackbar.description}
      />
    </>
  );
};

export default PackageDetails;
