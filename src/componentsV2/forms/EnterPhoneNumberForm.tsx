import React, { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import Input from '@/componentsV2/inputs/Input';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { colors } from '@/theme/colors';
import { isPossiblePhoneNumber } from 'react-phone-number-input';
import { PhoneNumberFieldType } from '@/FormUtils/phoneNumberInputForm';

interface EnterPhoneNumberFormProps {
  handleSubmit?: () => void;
  loadingBtnState: boolean;
  phonenumber: PhoneNumberFieldType;
  setPhonenumber?: Dispatch<SetStateAction<PhoneNumberFieldType>>;
  showHelperText?: boolean;
}

const EnterPhoneNumberForm: FC<EnterPhoneNumberFormProps> = ({
  handleSubmit,
  loadingBtnState,
  phonenumber,
  showHelperText = true,
  setPhonenumber
}) => {
  const [enableBtn, setBtnEnableStatus] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handlePhoneInputChange = (event: any) => {
    let phone: string;
    const { value } = event.target;

    let error = '';
    const { required, regex, errorMessage } = phonenumber;
    if (required && !value.trim()) {
      error = `Phone Number is required.`;
    } else if (regex && !regex.test(value)) {
      error = errorMessage;
    } else if (value.length < 10) {
      error = errorMessage;
    }

    setPhonenumber?.((prev) => ({
      ...prev,
      error
    }));

    const validPhone = isPossiblePhoneNumber(value.includes('+1') ? value : '+1' + value);

    if (validPhone) {
      phone = value.includes('+1') ? value.replace('+1', '') : value

      setPhonenumber?.((prev) => ({
        ...prev,
        value: phone
      }));
    }

    setInputValue(value);
  };

  useEffect(() => {
    if ((phonenumber?.required && phonenumber?.value?.length < 1) || phonenumber?.error) {
      setBtnEnableStatus(false);
    } else {
      setBtnEnableStatus(true);
    }
  }, [phonenumber]);

  const phoneNumberHelperTxt =
    'When you press Send Code, we’ll send you a SMS with a verification code. SMS fees may apply.';

  return (
    <>
      <Input
        id="phone-number"
        required
        label="Phone Number"
        helperText={phonenumber.error.length > 0 ? phonenumber.error : showHelperText ? phoneNumberHelperTxt : ""}
        value={inputValue}
        onChange={(e) => handlePhoneInputChange(e)}
        error={!!phonenumber.error}
        margin=" 0"
      />
      <ContainedButton size="large" fullWidth disabled={!enableBtn} loading={loadingBtnState} onClick={handleSubmit}>
        Send Code
      </ContainedButton>
    </>
  );
};

export default EnterPhoneNumberForm;
