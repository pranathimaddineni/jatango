import React, { useMemo, useState, useEffect } from 'react';
import { Page } from '@/lib';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import CloseIcon from '@mui/icons-material/Close';
import { ShopAdminLayout } from '../../../../layouts';
import { withShopAdminLayout } from '@/ssr';
import { useRouter } from 'next/router';
import { colors } from '../../../../theme/colors';
import BottomSheet from '../../../../components/Dialogs/BottomSheet';
import PrimaryButton from '../../../../components/Buttons/PrimaryButton';
import Input from '../../../../componentsV2/inputs/Input';
import ContainedButton from '../../../../componentsV2/buttons/ContainedButton';
import { toGidString, useSendConfirmationEmailToCustomerPOS } from '@/api/index';
import { useOrder } from '@/api/orders';
import ProgressSpinner from '../../../../components/ProgressSpinner';
import SnackbarComponent from '../../../../componentsV2/snackbars/Snackbar';

const EMAIL_REGEX =
  /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/;

  interface SnackbarStatus {
    description: string;
    open: boolean;
  }
  
  const OrderSuccess: Page = () => {
    const defaultSnackbarStatus: SnackbarStatus = {
      description: '',
      open: false
    };

  const [receiptSheetOpen, setReceiptSheetOpenState] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [enableSend, setSendEnableStatus] = useState(false);
  const [emailSendStatus, setEmailSendStatus] = useState<'idle' | 'sending' | 'success' | 'failure'>('idle');
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const [emailError, setEmailErrorStatus] = useState<{ state: boolean; message: string }>({
    state: false,
    message: ''
  });
  const [changeDue, setChangeDue] = useState<number>(0);

  const { query} = useRouter();
  const { orderid } = query;
  const { order: loadedOrder } = useOrder(orderid ? toGidString('Order', orderid as string) : '');
  const [sendConfirmationEmailToCustomerPOS, { error,  }] = useSendConfirmationEmailToCustomerPOS();

  useEffect(() => {
    if (loadedOrder?.payments?.nodes?.[0]?.__typename === "CashPayment") {
       setChangeDue(+loadedOrder?.payments?.nodes?.[0]?.changeDue.amount);
    }
  }, [loadedOrder])


  const theme = useMemo(() => createTheme(), []);

  const handleEmailInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setEmailInput(value);

    if (EMAIL_REGEX.test(value)) {
      setSendEnableStatus(true);
      setEmailErrorStatus({
        state: false,
        message: ''
      });
    } else {
      setSendEnableStatus(false);
      setEmailErrorStatus({
        state: true,
        message: 'Please enter a valid email'
      });
    }
  };

  const onEmailSubmit = async() => {
    setEmailSendStatus('sending');
    if (loadedOrder?.id && loadedOrder?.customerId) {
      const response = await sendConfirmationEmailToCustomerPOS({
        customerEmail: emailInput,
        customerId: loadedOrder.customerId,
        orderId: loadedOrder.id
      })

      return response
    }
  };

  const handleEmailSend = async() => {
    onEmailSubmit().then((res) => {
      if (res?.order?.id) {
        setEmailSendStatus('success')
        setOpenSnackbar({
          open: true,
          description: 'Email Receipt sent'
        })
      } else {
        setEmailSendStatus('failure')
        setOpenSnackbar({
          open: true,
          description: 'Could not email receipt. Please try again.'
        })
      }
    })
  }

  return (
      <ThemeProvider theme={theme}>
        <PageContainer>
          <CheckIcon />
          <OrderStatusText>Order Complete</OrderStatusText>
          <SummaryTable>
            <OrderNumberCell>Order #{loadedOrder?.orderNumber}</OrderNumberCell>
            <TotalCell>
              Total: <PurpleTextContainer>${loadedOrder?.total?.amount}</PurpleTextContainer>
            </TotalCell>
            {changeDue > 0 ? (
              <ChangeCell>
                Change: <RedTextContainer>${changeDue.toFixed(2)}</RedTextContainer>
              </ChangeCell>
            ) : (
              <></>
            )}
          </SummaryTable>
          {changeDue > 0  && (
            <ChangePromptTextContainer>Please return change due to customer</ChangePromptTextContainer>
          )}
          <PrimaryButton icon={<MailOutlineIcon />} onClick={() => setReceiptSheetOpenState(true)}>
            Email Receipt
          </PrimaryButton>
        </PageContainer>
        <BottomSheet
          open={receiptSheetOpen}
          title="Email Receipt"
          onClose={() => setReceiptSheetOpenState(false)}
          leftButton={
            <StyledIconButton onClick={() => setReceiptSheetOpenState(false)}>
             <CancelIcon />
            </StyledIconButton>
          }
          bodyColor={colors.white}
        >
          <Input 
          required
          label="Email"
          value={emailInput}
          onChange={(e) => handleEmailInput(e)}
          error={emailError.state}
          helperText={emailError.message}
          margin='16px 0'
          />
          <ContainedButton disabled={!enableSend} fullWidth size="large" onClick={() => handleEmailSend() }>{
            emailSendStatus === 'sending'?
            <ProgressSpinner size="24px" color={colors.white}/>
            :
            'Send'
          }</ContainedButton>
        </BottomSheet>
        {openSnackbar.open && (
        <>
          <SnackbarComponent
            margin="70px 16px 0px 16px"
            open={openSnackbar.open}
            autoHideDuration={6000}
            severity={emailSendStatus === 'success' ? 'success' : 'warning'}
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

OrderSuccess.layout = (props) => <ShopAdminLayout lockBodyScroll {...props}/>

export default OrderSuccess;

export const getServerSideProps = withShopAdminLayout();

const PageContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  padding: 20vh 24px 0 24px;
  align-items: center;
  justify-content: center;
`;

const CheckIcon = styled(TaskAltRoundedIcon)`
  height: 96px;
  width: 96px;
  color: ${colors.green700};
`;

const CancelIcon = styled(CloseIcon)`
  fill: ${colors.black};
`

const OrderStatusText = styled(Typography)`
  font-family: Poppins;
  font-size: 20px;
  font-weight: semi-bold;
  line-height: 20px;
  letter-spacing: 0;
  color: ${colors.green700};
  margin: 16px 0 16px 0;
  font-weight: bold;
`;

const SummaryTable = styled(Box)`
  width: 208px;
  box-shadow: 0 1px 6px 0 rgba(141, 143, 168, 0.2);
  border-radius: 8px;
  background-color: ${colors.white};

  text-align: center;
  font-family: Inter;
`;

const TotalCell = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 8px 0;
  font-size: 20px;
`;

const PurpleTextContainer = styled(Typography)`
  color: ${colors.purple500};
  font-weight: bold;
  font-size: 20px;
  margin: 0;
`;

const ChangeCell = styled(Box)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 8px 0;
  font-size: 20px;
  border-top: 1px solid #e1e3f4;
`;

const RedTextContainer = styled(Typography)`
  color: ${colors.red700};
  font-weight: bold;
  font-size: 20px;
  margin: 0;
`;

const OrderNumberCell = styled(Box)`
  background-color: ${colors.purple100};
  border-radius: 8px 8px 0 0;
  padding: 8px 0;
  font-size: 20px;
  font-weight: bold;
`;

const ChangePromptTextContainer = styled(Typography)`
  font-size: 14px;
  font-weight: regular;
  line-height: 21px;
  letter-spacing: 0;
  color: ${colors.gray800};
  margin: 16px 0;
`;

const StyledIconButton = styled(ButtonBase)(() => ({
  height: '100%',
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  padding: '0 16px'
}));
