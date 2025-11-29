import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FC, useState } from 'react';
import { colors } from '../../theme/colors';
import DeliveryMethodDialog from '../Dialogs/DeliveryMethodDialog';
import CustomCard from '../cards/Card';
import { AddressDictionary } from '../forms/ShippingForm';
import { useUpdateCheckoutPos } from '@/api/checkouts';
import { useRouter } from 'next/router';
import { toGidString } from '@/api/types';

interface DeliveryMethodProps {
  address: AddressDictionary;
  setAddress: (newAddress: AddressDictionary) => void;
  refetchCheckout?: () => void;
  ShopId?: string;
}

const DeliveryMethod: FC<DeliveryMethodProps> = ({ address, setAddress, refetchCheckout, ShopId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const addressParts = address.formattedAddress.split('\n');
  const { query } = useRouter();
  const [updateCheckoutPos] = useUpdateCheckoutPos();
  const customerId = typeof window !== 'undefined' && localStorage.getItem('PosCustomerId');
  const PosCheckoutId = query.PosCheckoutId && toGidString('Checkout', query.PosCheckoutId as string);

  const saveAddress = (newAddress: AddressDictionary, id: string) => {
    setAddress(newAddress);
    if (PosCheckoutId && customerId && ShopId) {
      updateCheckoutPos({
        customerId: customerId,
        checkoutId: PosCheckoutId,
        shippingCustomerAddressId: id,
        shopId: ShopId
      }).then(() => {
        setIsOpen(false);
        if (refetchCheckout) {
          refetchCheckout();
        }
      });
    }
  };

  const resetAddress = () => {
    setAddress({
      line1: '',
      line2: '',
      cityLocality: '',
      stateProvince: '',
      postalCode: '',
      countryCode: '',
      formattedAddress: '',
      email: '',
      phone: null,
      name: ''
    });
  };

  const toggleDeliveryMethod = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Box marginTop={'16px'}>
      <Typography textAlign={'start'} variant="h6" color={colors.gray700} padding={'8px'}>
        DELIVERY METHOD
      </Typography>

      {/* <CustomCard onClick={toggleDeliveryMethod}> */}
      <CustomCard>
        <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
          <Typography color={colors.black} variant="h6" fontWeight={'600'} fontSize={'16px'}>
            {address.formattedAddress !== '' ? 'Shipping' : 'Local Pickup'}
            <Typography color={colors.black} variant="h6" fontSize={'16px'}>
              {address.formattedAddress !== '' && addressParts.map((part, index) => <Box key={index}>{part}</Box>)}
            </Typography>
          </Typography>

          {/* <Typography color={colors.gray900} fontWeight={'600'} variant="h6" fontSize={'16px'}>
            <ArrowForwardIos fontSize="small" />
          </Typography> */}
        </Box>
      </CustomCard>

      <DeliveryMethodDialog
        open={isOpen}
        onClose={toggleDeliveryMethod}
        onSaveAddress={saveAddress}
        onResetAddress={resetAddress}
        address={address}
      />
    </Box>
  );
};

export default DeliveryMethod;
