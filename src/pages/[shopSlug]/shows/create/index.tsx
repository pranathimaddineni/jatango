import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Header from '@/componentsV2/headers/Header';
import Stack from '@mui/material/Stack';
import ProgressTracker from '@/components/ProgressTracker';
import Box from '@mui/material/Box';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import Input from '@/componentsV2/inputs/Input';
import AddAPhotoIcon from '@/img/add_a_photo.svg';
import CameraIcon from '@/img/camera.svg';
import { useRouter } from 'next/router';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { StaticDateTimePicker } from '@mui/x-date-pickers/StaticDateTimePicker';
import { Dialog } from '@mui/material';
import CalendarIcon from '@/img/calendar.svg';
import dayjs from 'dayjs';
import ImageCropper from '@/components/ImageCropper';
import slugify from 'slugify';
import RoutingLoaderLayout from '../../../../layouts/RoutingLoaderLayout';
import BottomSheet from '../../../../components/Dialogs/BottomSheet';
import { colors } from '../../../../theme/colors';
import CheckIcon from '@/img/check.svg';
import IconButton from '../../../../componentsV2/buttons/IconButtons/IconButton';

interface FormField {
  label: string;
  value: string;
  error: string;
  required: boolean;
  regex: string | null;
  errorMessage: string;
}

interface FormValues {
  name: FormField;
  description: FormField;
  dateAndTime: string;
  image: string;
}

const theme = createTheme({});

function formatDateTime(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(date.getDate()).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits of year

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';

  hours = hours % 12 || 12; // Convert 0 to 12 for 12-hour format

  return `${month}/${day}/${year} ${hours}:${minutes}${ampm}`;
}

const CreateShow = () => {
  const { query, push } = useRouter();

  const { desc, dt, img, name } = query;

  const [showDTPicker, setShowDTPicker] = useState(false);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [croppedImage, setCroppedImage] = useState(img);
  const [formValues, setFormValues] = useState<FormValues>({
    name: {
      label: 'Show Name',
      value: name as string,
      error: '',
      required: true,
      regex: null,
      errorMessage: ''
    },
    description: {
      label: 'Description',
      value: desc as string,
      error: '',
      required: false,
      regex: null,
      errorMessage: ''
    },
    dateAndTime: dt as string ?? formatDateTime(new Date()),
    image: ""
  });
  const [formValid, setFormValid] = useState<boolean>(false);

  const modifyImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const imageUrl = URL.createObjectURL(event.target.files[0]);
      setFormValues((prev) => {
        return {
          ...prev,
          image: imageUrl
        }
      })
      setIsCropperOpen(true);
    }
  };

  const isFormValid = () => {
    const valid = Object.values(formValues).every((field: any) => !field.required || (field.value?.trim() !== "" && !field.error)) && croppedImage
    return Boolean(valid)
  };

  useEffect(() => {
    setFormValid(isFormValid());
  }, [formValues, croppedImage])


  const handleSubmit = async () => {

    push({
      pathname: `/${query?.shopSlug}/shows/create/${slugify(formValues.name.value).toLowerCase()}/select-platforms`,
      query: {
        ...query,
        name: formValues.name.value,
        desc: formValues.description.value,
        dt: formValues.dateAndTime,
        img: croppedImage
      }
    })

  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormValues((prev) => {
      const field = prev[name as keyof FormValues];

      if (!field || typeof field === "string") return prev; // Ensures we only update form fields

      let error = "";
      if (field.required && !value.trim()) {
        error = `${field.label} is required`;
      } else if (field.regex && !new RegExp(field.regex).test(value)) {
        error = field.errorMessage || `Invalid ${field.label}`;
      }

      return {
        ...prev,
        [name]: {
          ...field,
          value,
          error
        }
      };
    });
  };



  return (
    <RoutingLoaderLayout>
      <ThemeProvider theme={theme}>
        <Stack gap="16px">
          <Header title="New Live Show" shadow onCancel={() => { push(`/${query?.shopSlug}/shows`) }} />
          <Stack px="6px">
            <ProgressTracker currentValue={1} totalCount={4} hideText />
          </Stack>
          <Stack px="16px" gap="16px">
            {/* Upload Photo */}
            <Stack direction="row" gap="8px" pl="16px">
              <Stack flex="1" gap="4px" justifyContent="center">
                <Paragraph size="md" fontWeight="bold" color={colorTokens.textPrimary}>
                  A Picture's Worth a Thousand Words
                </Paragraph>
                <Paragraph size="sm">
                  <span style={{ color: colorTokens.textAlert }}>*</span>Add a cover photo that lets you stand out
                </Paragraph>
                <Paragraph size="xs" color={colorTokens.textSubtle}>
                  (Recommended 324 x 460px)
                </Paragraph>
              </Stack>
              <Stack flex="1">
                <DottedBox style={croppedImage ? { background: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.00) 70%, rgba(0, 0, 0, 0.25) 80.01%, rgba(0, 0, 0, 0.25) 100%), url(${croppedImage}) lightgray 50% / cover no-repeat`, backgroundSize: "cover", backgroundPosition: "center" } : {}}>
                  {
                    croppedImage ?
                      <Stack
                        position="absolute"
                        top="8px"
                        right="8px"
                      >
                        <EditButton>
                          <CameraIcon />
                        </EditButton>
                      </Stack>
                      :
                      <Stack
                        position="absolute"
                        right="50%"
                        left="50%"
                        sx={{ transform: "translate(-50%, -50%)" }}
                      >
                        <AddAPhotoIcon height="24px" width="24px" />
                      </Stack>
                  }

                  <input
                    style={{
                      height: "100%",
                      width: "100%",
                      border: "1px solid",
                      opacity: "0"
                    }}
                    type="file"
                    onChange={modifyImage}
                    accept="image/*"
                    id={`profile-image-input`} />

                  <Stack pb="8px" width="146px">
                    <Heading size="md" color={colors.white} style={{
                      textShadow: "0px 0px 2px #000",
                      whiteSpace: "normal", // Ensures wrapping
                      wordWrap: "break-word", // Breaks long words
                      overflowWrap: "break-word", // Ensures wrapping in all cases
                      lineHeight: "25px"
                    }}>{formValues.name.value}</Heading>
                  </Stack>
                </DottedBox>
              </Stack>
            </Stack>
            <Input
              label="Show Name"
              required
              margin='0'
              value={formValues.name.value}
              name="name"
              onChange={handleChange}
              error={Boolean(formValues.name.error)}
              helperText={formValues.name.error}
            />

            <Input
              label="Description"
              margin="0"
              multiline
              rows={3}
              helperText={formValues.description.error || "200 character limit"}
              value={formValues.description.value}
              name="description"
              onChange={(e) => handleChange(e)}
              error={Boolean(formValues.description.error)}
            />

            {/* Show Date & Time */}
            <Input label="Show Date & Time" required margin='0' onClick={() => setShowDTPicker(true)} endIcon={<CalendarIcon />} value={formValues.dateAndTime} shrinkLabel />

            <Stack position="fixed" width="calc(100% - 32px)" bottom="32px">
              <ContainedButton onClick={handleSubmit} disabled={!formValid}>Continue</ContainedButton>
            </Stack>
          </Stack>
        </Stack>
        <BottomSheet rightButton={<IconButton size="large" onClick={() => {
          setShowDTPicker(false)
        }}>
          <CheckIcon />
        </IconButton>} title="Select Date & Time" height="fit-content" bodyColor={colors.white} open={showDTPicker} onClose={() => setShowDTPicker(false)}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <StyledCalendar value={dayjs(formValues.dateAndTime)} onChange={(d) => {
              setFormValues((prev) => {
                return {
                  ...prev,
                  dateAndTime: formatDateTime(d?.toDate() as Date)
                }
              })
            }} slotProps={{
              tabs: {
                dateIcon: <Paragraph size="md" style={{ textTransform: "capitalize", fontFamily: "Poppins" }}>Date</Paragraph>,
                timeIcon: <Paragraph size="md" style={{ textTransform: "capitalize", fontFamily: "Poppins" }}>Time</Paragraph>,
              }
            }} />
          </LocalizationProvider>
        </BottomSheet>
        {
          isCropperOpen && <ImageCropper cropSize={{
            width: 324,
            height: 460
          }} cropShape='rect' objectFit="horizontal-cover" image={formValues.image} handleOpen={setIsCropperOpen} onCropComplete={(croppedImage) => {
            setIsCropperOpen(false)
            const croppedImageUrl = URL.createObjectURL(croppedImage);
            setCroppedImage(croppedImageUrl)
          }} />
        }
      </ThemeProvider >
    </RoutingLoaderLayout >
  )
}

export default CreateShow;

const DottedBox = styled(Box) <{ required?: boolean }>`
  position: relative;
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23D4D7E8' stroke-width='3' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  height: 230px;
  color: ${colorTokens.iconPrimary};
`;

const StyledCalendar = styled(StaticDateTimePicker)(() => ({
  width: "100%",
  '& .MuiPickersLayout-root': {
    fontFamily: "Poppins !important",
  },

  '& .MuiDateTimePickerToolbar-root': {
    '.MuiTypography-overline': {
      display: "none"
    }
  },

  '& .MuiDateCalendar-root': {
    fontFamily: "Poppins"
  },

  '& .MuiDialogActions-root': {
    display: "none"
  },

  '& .MuiPickersDay-root[aria-selected=true]': {
    backgroundColor: `${colorTokens.textPrimary} !important`
  },

  '& .MuiTabs-indicator': {
    backgroundColor: `${colorTokens.textPrimary} !important`
  },

  // ✅ Change the text color of the selected tab
  '& .MuiTab-root.Mui-selected': {
    color: 'purple !important', // Change to your desired purple color
  },
}));

const EditButton = styled(Stack)(() => ({
  width: "28px",
  height: "28px",
  padding: "4px",
  backgroundColor: "rgba(255, 255, 255, 0.75)",
  borderRadius: "36px",
  justifyContent: "center",
  alignItems: "center",

  '& svg': {
    color: colorTokens.iconDefault,
    width: "20px",
    height: "20px"
  }
}))