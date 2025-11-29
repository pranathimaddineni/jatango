import React, { useEffect, useState } from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import SubPageLayout from '../../../../../layouts/SubPageLayout';
import { useRouter } from 'next/router';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { toGidString } from '@/api/types';
import { useShopOrder } from '@/api/orders';
import Stack from '@mui/material/Stack';
import PackageCard from '../../../../../components/orders/cards/PackageCard';
import ProgressSpinner from '../../../../../components/ProgressSpinner';
import OutlineButton from '../../../../../componentsV2/buttons/OutlineButton';
import OrderNumberWithShipping from '../../../../../components/orders/OrderNumberWithShipping';
import PackageDetails from '../../../../../componentsV2/Shipping/PackageDetails';
import { PackageStatus, useCreatePackage, useDeletePackage, WeightUnit } from '../../../../../api';

const CreateLabel: Page = () => {
  const { query, push } = useRouter();
  const [packages, setPackages] = useState<any[]>([]);
  const { shopOrder, loading, refetch } = useShopOrder(
    toGidString('ShopOrder', query.OrderId as string)
  );
  const [createPackage, { loading: createpackageLoading }] = useCreatePackage();
  const [deletePackage] = useDeletePackage();

  useEffect(() => {
    if (shopOrder?.id && shopOrder?.orderPackages?.nodes) {
      refetch();
      const formattedPackages = shopOrder.orderPackages.nodes
        .filter((node) => node.status !== PackageStatus.REFUNDED && node.status !== PackageStatus.READY_TO_SHIP)
        .map((node, index) => {
          let weightValues = {};
          let weightUnit = node.primaryWeight?.unit === WeightUnit.KILOGRAMS ? 'kg' : 'lbs/oz';

          if (node.primaryWeight?.unit === WeightUnit.KILOGRAMS) {
            weightValues = {
              kg: node.primaryWeight?.value.toString()
            };
            weightUnit = 'kg';
          } else if (node.primaryWeight?.unit === WeightUnit.POUNDS) {
            weightValues = {
              lbs: node.primaryWeight?.value.toString(),
              oz: node.secondaryWeight?.value.toString()
            };
            weightUnit = 'lbs/oz';
          }

          return {
            dimensions: node.shippingCarrierPackage?.dimensions || node?.shippingUserPackage?.dimensions || {},
            name: node.shippingCarrierPackage?.name || node.shippingUserPackage?.name,
            orderPackageId: node.id,
            packageId: node.shippingUserPackage?.id || node?.shippingCarrierPackage?.id,
            number: index + 1,
            weightUnit: weightUnit,
            weightValues: weightValues,
            orderFulfilmentLineItems: node.orderFulfilmentLineItems,
            packageType: node.shippingCarrierPackage?.packageType
          };
        });
      setPackages(formattedPackages);
    }
  }, [shopOrder?.id, shopOrder?.orderPackages?.nodes]);

  const addNewPackage = () => {
    const lastPackage =
      shopOrder?.orderPackages?.nodes && shopOrder?.orderPackages?.nodes[shopOrder?.orderPackages?.nodes?.length - 1];
    const packageId = lastPackage?.shippingUserPackage?.id
      ? lastPackage?.shippingUserPackage?.id
      : lastPackage?.shippingCarrierPackage?.id;
    const isCustom = lastPackage?.shippingUserPackage?.id ? true : false;
    if (shopOrder?.id && packageId) {
      createPackage({
        shopOrderId: shopOrder?.id,
        carrierPackageId: packageId,
        isCustomPackage: isCustom
      }).then(() => {
        refetch();
        push(`/${query.shopSlug}/sales/details/${query.OrderId}/create-label`);
      });
    }
  };

  const removePackage = (orderPackageId: string) => {
    if (shopOrder?.id && orderPackageId) {
      deletePackage({
        shopOrderId: shopOrder?.id,
        orderPackageId: orderPackageId
      }).then(() => {
        refetch();
      });
    }
  };

  return (
    <>
      {loading ? (
        <ProgressSpinner />
      ) : (
        shopOrder && (
          <>
            <OrderNumberWithShipping
              referenceNumber={shopOrder?.order?.orderNumber}
              shippingTotal={Number(shopOrder?.shippingTotal?.amount)}
            />
            {packages.map((pkg, index) => (
              <PackageCard
                key={index}
                refetch={refetch}
                deleteIcon={packages.length > 1}
                removePackage={removePackage}
                packages={packages}
                setPackages={setPackages}
                uniquePackage={pkg}
              />
            ))}
            <OutlineButton
              onClick={addNewPackage}
              size="large"
              fullWidth
              disabled={false}
              loading={createpackageLoading}
            >
              <Stack direction="row" alignItems="center" columnGap="8px">
                <AddOutlinedIcon />
                Package #{packages.length + 1}
              </Stack>
            </OutlineButton>
            <PackageDetails packages={packages} shopOrder={shopOrder} />
            {/* <PrimaryButton disabled={!enableShippingOptions}>Show Shipping Options</PrimaryButton> */}
          </>
        )
      )}
    </>
  );
};

CreateLabel.layout = (props) => {
  const { query } = useRouter();

  return (
    <SubPageLayout
      {...props}
      containerPadding="105px 16px 16px 16px"
      title="Create Shipping Label"
      backUrl={`/${query?.shopSlug}/orders/details/${query?.OrderId}`}
    />
  );
};

export default CreateLabel;

export const getServerSideProps = withShopAdminLayout();
