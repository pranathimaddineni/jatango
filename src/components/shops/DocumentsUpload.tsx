import { Box, Button, ThemeProvider, createTheme, styled } from '@mui/material';
import React, { FC, useMemo, useRef, useState } from 'react';
import { Heading, Overline, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import OutlineButton from '../../componentsV2/buttons/OutlineButton';
import { FileUploadOutlined } from '@mui/icons-material';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import Delete from '../../img/delete.svg';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { SnackbarStatus } from '../forms/ShippingForm';
import axios from 'axios';
import { devUrl } from '../../RestAPI';
import { useShopBySlug } from '../../api';
import { useRouter } from 'next/router';

interface UploadDocumentsProps {
  accessToken: string;
}

const UploadDocumentsInfo: FC<UploadDocumentsProps> = ({ accessToken }) => {
  const theme = useMemo(() => createTheme(), []);
  const supportedFormats = ['application/pdf', 'image/png', 'image/jpeg'];
  const maxFileSize = 50 * 1024 * 1024;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [continueDisabled, setContinueDisabled] = useState(true);
  const { query, push } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const [loader, setLoader] = useState(false);


  const defaultSnackbarStatus: SnackbarStatus = {
    description: '',
    open: false
  };
  const [openSnackbar, setOpenSnackbar] = useState<SnackbarStatus>(defaultSnackbarStatus);

  const uploadFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;

    if (!file) {
      setSelectedFile(null);
      setContinueDisabled(true);
    }

    if ((file && file.size > maxFileSize) || (file && !supportedFormats.includes(file.type))) {
      const message = file.size > maxFileSize ? 'File Size exceeds 50 MB' : 'File format is not supported';

      setOpenSnackbar({
        open: true,
        description: message
      });

      event.target.value = '';
      setSelectedFile(null);
      setContinueDisabled(true);
    } else {
      setSelectedFile(file);
      setContinueDisabled(false);
    }
  };

  const DeleteFile = () => {
    setSelectedFile(null);
    setContinueDisabled(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = async () => {
    setLoader(true)
    if (shop && selectedFile) {
      const formData = new FormData();
      formData.append('license', selectedFile);
      formData.append('shopId', shop.id);

      try {
        await axios
          .post(`${devUrl}/shops/upload-license`, formData, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'multipart/form-data'
            }
          })
          .then(() => {
            push(`/${query.shopSlug}/financialsetup/connectbank`);
            setLoader(false)
          });
      } catch (error) {
        console.error('Error uploading file:', error);
        setLoader(false)

      }
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box paddingLeft={'24px'} paddingRight={'24px'} marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Upload Documents
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          To verify you’re a licensed wholesaler, please upload a copy of your vendor's license.{' '}
        </Paragraph>
        <Overline
          size="md"
          fontWeight={'bold'}
          color={colorTokens.textDefault}
          marginTop={'16px'}
          marginBottom={'16px'}
        >
          VENDOR'S LICENSE
        </Overline>

        {!selectedFile ? (
          <DottedBox>
            <OutlineButton size="small" onClick={uploadFile}>
              <FileUploadOutlined />
              Upload File
            </OutlineButton>
            <FileInput type="file" ref={fileInputRef} onChange={handleFileChange} />
            <Paragraph size="2xs" paddingTop={'8px'} color={colorTokens.textSubtle}>
              Supported formats .pdf, .png, .jpg
            </Paragraph>
            <Paragraph size="2xs" paddingBottom={'8px'} color={colorTokens.textSubtle}>
              Maximum file size 50 MB
            </Paragraph>
          </DottedBox>
        ) : (
          <SelectedFileBox>
            <Box display="flex" alignItems="center" gap={'16px'}>
              <Box>
                <InsertDriveFileOutlinedIcon />
              </Box>
              <Box>
                <Paragraph size="sm">{selectedFile.name}</Paragraph>
              </Box>
            </Box>
            <Button onClick={DeleteFile}>
              <Delete />
            </Button>
          </SelectedFileBox>
        )}

        <Box paddingTop={'24px'} paddingBottom={'24px'}>
          <ContainedButton fullWidth type="submit" size="large"loading={loader} disabled={continueDisabled} onClick={handleUpload}>
            Continue
          </ContainedButton>
        </Box>

        {openSnackbar.open && (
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
        )}
      </Box>
    </ThemeProvider>
  );
};
export default UploadDocumentsInfo;

const DottedBox = styled(Box)`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%235A37BC' stroke-width='2' stroke-dasharray='6%2c 14' stroke-dashoffset='11' stroke-linecap='square'/%3e%3c/svg%3e");
  padding: 32px 0px 0px 0px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
const SelectedFileBox = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid ${colorTokens.borderSubtle};
  box-shadow: 0px 2px 8px 0px rgba(141, 143, 168, 0.22);
`;

const FileInput = styled('input')`
  display: none;
`;
