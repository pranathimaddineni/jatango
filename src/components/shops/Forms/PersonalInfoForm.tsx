import React, { FC, useEffect, useMemo, useState } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/material';
import Input from '../../../componentsV2/inputs/Input';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import { Paragraph } from '../../../theme/text-variants';
import { toGidString, useCreatePaymentAccount, useGetUsersByEmail, useShopBySlug } from '../../../api';
import ProgressSpinner from '../../ProgressSpinner';
import SnackbarComponent from '../../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../../forms/ShippingForm';
import { colorTokens } from '../../../theme/color-tokens';
import { Personalfields } from '../../../FormUtils/PersonalForm';
import { getCurrentDate } from '../../../DateUtils';
import DateCalendar from '@/componentsV2/calendars/DateCalendar';
import { Dayjs } from 'dayjs';
import { handleDobInputChange } from '../../../lib/utils/user';
import { useUser } from '@auth0/nextjs-auth0';

interface PersonalInfoFormProps { }

const PersonalInfoForm: FC<PersonalInfoFormProps> = ({ }) => {
  const theme = useMemo(() => createTheme(), []);
  const { push, query } = useRouter();
  const [isFormValid, setIsFormValid] = useState(false);
  const [formState, setFormState] = useState(Personalfields);
  const [loader, setLoader] = useState(false);
  const [createPaymentAccount, { loading: createpaymentloading, error }] = useCreatePaymentAccount();
  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [openCalendar, setOpenCalendar] = useState({
    open: false,
    name: 'DateofBirth'
  });

  function convertDateFormat(dateString: string): string {
    // Split the input date string into components
    const [year, month, day] = dateString?.split("-");

    // Validate the input format
    if (!year || !month || !day || year.length !== 4 || month.length !== 2 || day.length !== 2) {
      throw new Error("Invalid date format. Expected YYYY-MM-DD.");
    }

    // Return the reformatted date
    return `${month} / ${day} / ${year}`;
  }

  const { user } = useUser();
  const { data: userByEmailQuery } = useGetUsersByEmail(user?.email as string);

  const userDetails = userByEmailQuery?.usersByEmail?.nodes?.[0];

  useEffect(() => {
    if (userByEmailQuery && userDetails) {
      let firstName = '';
      let lastName = '';
      let dateOfBirth = '';
  
      if (userDetails?.name) {
        const nameParts = userDetails.name.split(" ");
        firstName = nameParts[0] || '';
        lastName = nameParts[1] || '';
      }
  
      if (userDetails?.userDemographics?.[0]?.dateOfBirth) {
        dateOfBirth = convertDateFormat(userDetails.userDemographics[0].dateOfBirth);
      }
  
      setFormState((prev) => ({
        ...prev,
        LegalFirstName: {
          ...prev.LegalFirstName,
          value: firstName,
        },
        LegalLastName: {
          ...prev.LegalLastName,
          value: lastName,
        },
        dateOfBirth: {
          ...prev.dateOfBirth,
          value: dateOfBirth,
        },
      }));
    }
  }, [userDetails]);

  const convertDayJsToString = (e: Dayjs | undefined) => {
    const d = e?.date();
    let m = e?.month();
    const y = `${e?.year().toString()[2]}${e?.year().toString()[3]}`;

    if (m !== undefined) {
      m = m + 1;
    }

    const newDate = `${m}/${d}/${y}`;
    return newDate;
  };

  const handleChange = (fieldName: keyof typeof formState, event: any) => {
    let value = event.target.value;
    let error = '';
    const { required, regex, errorMessage } = formState[fieldName];
    if (required && !value?.trim()) {
      error = `${event.target.id} is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    }

    if (fieldName === "dateOfBirth") {
      handleDobInputChange(event, setFormState)
      return;
    }

    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: {
        ...prevState[fieldName],
        value,
        error
      }
    }));
  };

  const onCustomDateChange = (e: Dayjs | undefined, name: string) => {
    const newDate = convertDayJsToString(e);
    handleChange(name as keyof typeof formState, newDate);
  };

  useEffect(() => {
    if (error) {
      setLoader(false);
      setOpenSnackbar({
        open: true,
        description: String(error?.message) || 'Something went wrong'
      });
    }
  }, [error]);

  const fetchIpAddress = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (err) {
      console.error('Failed to fetch IP address:', err);
      return '127.0.0.1';
    }
  };

  const handleSubmit = async () => {
    setLoader(true);
    const isValid = validateForm();
    if (isValid) {
      if (query.shopSlug && shop) {
        const ipAddress = await fetchIpAddress();
        createPaymentAccount({
          shopId: toGidString('Shop', shop.id as string),
          tosAcceptanceDate: getCurrentDate(),
          tosAcceptanceIp: ipAddress,
          individualAccountCreationInfo: {
            dateOfBirth: formState.dateOfBirth.value,
            last4DigitsOfSsn: formState.DigitsofSSN.value,
            legalFirstName: formState.LegalFirstName.value,
            legalLastName: formState.LegalLastName.value
          }
        }).then(() => {
          push(`/${query.shopSlug}/financialsetup`);
        });
      }
    }
  };

  useEffect(() => {
    validateForm();
  }, [formState]);

  const validateForm = () => {
    let isValid = true;
    for (const field in formState) {
      const value = formState[field as keyof typeof formState].value;
      const error = formState[field as keyof typeof formState].error;
      const required = formState[field as keyof typeof formState].required;
      if (required && (!value.trim() || error)) {
        isValid = false;
        break;
      }
    }
    setIsFormValid(isValid);
    return isValid;
  };

  return (
    <ThemeProvider theme={theme}>
      {!shop ? (
        <Box marginTop={'32px'}>
          <ProgressSpinner size="3rem" />
        </Box>
      ) : (
        <>
          <Box component={'form'} marginTop={'16px'} onSubmit={(e: any) => {
            e.preventDefault(e);
            handleSubmit();
          }}>
            <Input
              id="Legal First Name"
              required
              label="Legal First Name"
              name="LegalFirstName"
              value={formState.LegalFirstName.value}
              error={!!formState.LegalFirstName.error}
              helperText={formState.LegalFirstName.error}
              onChange={(e) => handleChange('LegalFirstName', e)}
            />
            <Input
              id="Legal Last Name"
              label="Legal Last Name"
              name="LegalLastName"
              required
              value={formState.LegalLastName.value}
              error={!!formState.LegalLastName.error}
              helperText={formState.LegalLastName.error}
              onChange={(e) => handleChange('LegalLastName', e)}
            />
            <Paragraph size="xs" color={colorTokens.textSubtle} paddingBottom={'32px'}>
              Your legal name must exactly match your Driver's License and state records.
            </Paragraph>
            <DateCalendar
              name={openCalendar.name}
              open={openCalendar.open}
              toggleOpen={setOpenCalendar}
              onChange={onCustomDateChange}
            />
            {/* <Box
              onClick={() => {
                setOpenCalendar({
                  name: 'DateofBirth',
                  open: true
                });
                document.body.scrollTop = 0;
              }}
            >
              <Input
                id="Date of Birth"
                onFocus={(e) => e.preventDefault()}
                required
                label="Date of Birth"
                name="DateofBirth"
                value={formState.DateofBirth.value}
                error={!!formState.DateofBirth.error}
                helperText={formState.DateofBirth.error}
              />
            </Box> */}
            <Input
              label="Date of Birth"
              id="dateOfBirth"
              name="dateOfBirth"
              required
              shrinkLabel
              placeholder="MM / DD / YYYY"
              value={formState.dateOfBirth.value}
              error={formState.dateOfBirth.error.length > 0}
              helperText={formState.dateOfBirth.error.length > 0 ? formState.dateOfBirth.errorMessage : ''}
              onChange={(e) => handleChange('dateOfBirth', e)}
            />
            <Input
              id="Last 4 Digits of SSN"
              label="Last 4 Digits of SSN"
              placeholder="Last 4 Digits of SSN"
              name="DigitsofSSN"
              required
              type="number"
              value={formState.DigitsofSSN.value}
              error={!!formState.DigitsofSSN.error}
              helperText={formState.DigitsofSSN.error}
              ssnFormat={true}
              onChange={(e) => handleChange('DigitsofSSN', e)}
            />
            <Paragraph size="xs" paddingTop={'4px'} color={colorTokens.textSubtle} paddingBottom={'24px'}>
              We only use the last four digits your Social Security Number(SSN) to verify your identity for tax purposes
              on any sales you make.
            </Paragraph>
            <Box paddingTop={'24px'} paddingBottom={'24px'}>
              <ContainedButton
                fullWidth
                type="submit"
                loading={createpaymentloading || loader}
                size="large"
                disabled={!isFormValid}
                onClick={handleSubmit}
              >
                Continue
              </ContainedButton>
            </Box>
          </Box>
        </>
      )}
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

export default PersonalInfoForm;
