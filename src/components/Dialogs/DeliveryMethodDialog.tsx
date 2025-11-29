import ArrowBack from '@mui/icons-material/ArrowBack';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import { FC, useEffect, useState } from 'react';
import styled from 'styled-components';
import { colors } from '../../theme/colors';
import SegmentedButton from '../Buttons/SegmentedButton';
import ShippingForm from '../forms/ShippingForm';
import { AddressDictionary } from '../forms/ShippingForm';
import BottomSheet from './BottomSheet';

interface DeliveryMethodDialogProps {
  open: boolean;
  onClose: () => void;
  onSaveAddress: (newAddress: AddressDictionary, id: string) => void;
  onResetAddress: () => void;
  address: AddressDictionary;
}

interface PopupStyles {
  top: string;
  height: string;
  borderRadius: string;
  backgroundColor: string;
}

const DeliveryMethodDialog: FC<DeliveryMethodDialogProps> = ({
  open,
  onClose,
  onSaveAddress,
  onResetAddress,
  address
}) => {
  const [isPickup, setIsPickup] = useState<boolean>(true);
  const [showShippingForm, setShowShippingForm] = useState<boolean>(false);

  useEffect(() => {
    const storedMethod = localStorage.getItem('selectedDeliveryMethod');
    if (storedMethod) {
      setIsPickup(storedMethod === 'pickup');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedDeliveryMethod', isPickup ? 'pickup' : 'shipping');
  }, [isPickup]);

  const enableShippingForm = () => {
    setShowShippingForm(true);
    setIsPickup(false);
  };

  const disableShippingForm = () => {
    setShowShippingForm(false);
    setIsPickup(true);
  };

  const TogglePopup = () => {
    onClose();
  };

  const popupStyles: PopupStyles = {
    top: showShippingForm ? '20vh' : '39vh',
    height: showShippingForm ? '932px' : '436px',
    borderRadius: '20px 20px 0 0',
    backgroundColor: colors.white
  };

  return (
    <BottomSheet
      title={'Delivery Method'}
      open={open}
      leftButton={
        <StyledIconButton onClick={() => onClose()}>
          <BackIcon />
        </StyledIconButton>
      }
      onClose={onClose}
      styles={popupStyles}
      bodyColor={colors.white}
      children={
        <ChildrenBox>
          <>
            <SegmentedButton
              margin="16px 0"
              left={
                <>
                  <PickupIcon /> Pickup
                </>
              }
              leftOnClick={disableShippingForm}
              right={
                <>
                  <ShippingIcon /> Shipping
                </>
              }
              rightOnClick={enableShippingForm}
              selected={isPickup ? 'left' : 'right'}
            />
            {!isPickup && showShippingForm && (
              <Box>
                <ShippingForm addressData={address} onClosePopup={TogglePopup} onSaveAddress={onSaveAddress} />
              </Box>
            )}
            <Box>
              <ConfirmButtonBox>
                {!showShippingForm && isPickup ? (
                  <Box marginTop={'30px'}>
                    <ConfirmButton
                      variant="contained"
                      onClick={() => {
                        onResetAddress();
                        TogglePopup();
                      }}
                    >
                      Done{' '}
                    </ConfirmButton>
                  </Box>
                ) : (
                  ''
                )}
              </ConfirmButtonBox>
            </Box>
          </>
        </ChildrenBox>
      }
    />
  );
};

export default DeliveryMethodDialog;

const ConfirmButtonBox = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
`;

const ConfirmButton = styled(Button)`
  height: 56px;
  width: 342px;
  border-radius: 20px;
  text-transform: none;
  background-color: ${colors.purple500};
`;

const PickupIcon = styled(PersonIcon)`
  height: 18px;
  width: 18px;
  margin-right: 5px;
`;

const ShippingIcon = styled(LocalShippingIcon)`
  height: 18px;
  width: 18px;
  margin-right: 5px;
`;

const ChildrenBox = styled.div`
  max-height: 85vh;
  overflow-y: auto;
`;

const BackIcon = styled(ArrowBack)(() => ({
  fill: colors.black
}));

const StyledIconButton = styled(ButtonBase)(() => ({
  height: '100%',
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  padding: '0 16px'
}));
