import React, { FC, useEffect, useState } from 'react';
import { isPossiblePhoneNumber } from 'react-phone-number-input';
import Box from '@mui/material/Box';
import { useCreateOrGetGuestCustomer } from '@/api';
import { useRouter } from 'next/router';
import Input from '../../componentsV2/inputs/Input';
import { Paragraph } from '../../theme/text-variants';

import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import { colorTokens } from '../../theme/color-tokens';

interface GuestFormProps {
  shopSlug: string | string[];
}

const GuestForm: FC<GuestFormProps> = ({ shopSlug }) => {
  const [fieldEmpty, setFieldEmpty] = useState<boolean>(true);
  const [fieldError, setFieldError] = useState<{ state: boolean; message: string | undefined }>({
    state: false,
    message: ''
  });
  const { push } = useRouter();
  const [phonenumber, setPhonenumber] = useState('');
  const [verifiedPhoneNumber, setVerifiedPhoneNumber] = useState<string | null>(null);
  const [enableBtn, setBtnEnableStatus] = useState(false);
  const [createOrGetGuestCustomer, { customer, error, loading }] = useCreateOrGetGuestCustomer();

  const digitMask = (value: any) => {
    // Allows only numbers and decimals
    value = value.replace(/[^0-9]/g, '');
    return value;
  };

  const handleSearchChange = (value: string) => {
    if (value === undefined || value?.length === 0) {
      setFieldEmpty(true);
      setFieldError({
        state: true,
        message: 'This field is required'
      });
    } else if (!isPossiblePhoneNumber('+1' + value)) {
      setFieldError({
        state: true,
        message: 'Please enter a valid phone number'
      });
    } else {
      setFieldError({
        state: false,
        message: ''
      });
      setFieldEmpty(false);
    }

    
    if(isPossiblePhoneNumber('+1' + value)) {
      setVerifiedPhoneNumber('+1' + value);
    }
    setPhonenumber(digitMask(value));
  };

  useEffect(() => {
    if (fieldEmpty || fieldError.state) {
      setBtnEnableStatus(false);
    } else {
      setBtnEnableStatus(true);
    }
  }, [fieldEmpty, fieldError]);

  useEffect(() => {
    if (error) {
      setFieldError({
        state: true,
        message: error.message
      });
    }
  }, [error]);

  useEffect(() => {
    if (customer?.id) {
      localStorage.setItem('PosCustomerId', customer.id);
      push({
        pathname: `/${shopSlug}/orders/neworder`,
        query: { found: customer && customer?.name ? true : false }
      });
    }
  }, [customer?.id, push, shopSlug]);

  const handleSubmit = async () => {
    try {
      await createOrGetGuestCustomer({
        request: {
          phone: verifiedPhoneNumber
        }
      });
    } catch (error) {
      console.error('Error creating or getting guest customer:', error);
    }
  };

  return (
    <Box marginTop={'16px'} paddingBottom="5rem">
      <Input required label="Phone Number" value={phonenumber} onChange={(e) => handleSearchChange(e.target.value)} error={fieldError.state} helperText={fieldError.message} margin="0"/>
      <Paragraph color={colorTokens.textSubtle} margin="4px 16px 16px 16px" size="xs">By pressing Submit, you are agreeing on behalf of the customer for them to receive a one-time SMS message. Standard fees may apply.</Paragraph>
      <ContainedButton size="large" fullWidth disabled={!enableBtn} loading={loading || customer ? true : false} onClick={handleSubmit}>
        Submit
      </ContainedButton>
    </Box>
  );
};

export default GuestForm;