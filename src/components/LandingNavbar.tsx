import React, { FC, useState } from 'react';
// import { Box, HStack, Flex, Button } from '@jatango/design';
import Link from 'next/link';
import Logo from '../img/logo.svg';
import { useAuth } from '@/lib';
import { useRouter } from 'next/router';
import { Box, createTheme, Stack, ThemeProvider } from '@mui/material';
import OutlineButton from '../componentsV2/buttons/OutlineButton';
import ContainedButton from '../componentsV2/buttons/ContainedButton';
import { auth } from '../../auth0.config';

const theme = createTheme({});

const LandingNavbar: FC = () => {
  const { push } = useRouter();
  const [loggingIn, setLoggingIn] = useState<boolean>(false);
  const [signingUp, setSigningUp] = useState<boolean>(false);
  const { isLoggedIn, signup, login } = useAuth();



  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" columnGap="8px" p="16px" alignItems="center" justifyContent="space-between" mb="64px">
        <Box>
          <Logo width="128px" />
        </Box>
        <Stack direction="row" columnGap="8px">
          {isLoggedIn ? (
            <OutlineButton
              onClick={async () => {
                setLoggingIn(true);
                await push('/account');
              }}
            >
              My Account
            </OutlineButton>
          ) : (
            <>
              <ContainedButton
                loading={loggingIn}
                onClick={async () => {
                  setLoggingIn(true);
                  // login('/account');
                }}
              >
                Log In
              </ContainedButton>
              <OutlineButton
                loading={signingUp}
                onClick={async () => {
                  setSigningUp(true);
                  // await signup(null, '/account');
                  push('/signup?user=b');
                }}
              >
                Sign Up
              </OutlineButton>
            </>
          )}
        </Stack>
      </Stack>
    </ThemeProvider>
    // <Flex as="header" width="100%" justifyContent="center">
    //   <Flex
    //     flexDirection={{base: 'row', xs: 'row'}}
    //     flex="1"
    //     alignItems="center"
    //     justifyContent="center"
    //     pt="3rem"
    //     // maxWidth="100%"
    //     px={{ base: '0px', xs: '1rem' }}
    //   >
    //     <Link href="/">
    //       <Box cursor="pointer">
    //         <Logo width="160px" />
    //       </Box>
    //     </Link>
    //     <HStack
    //       alignItems={{ base: 'center', md: 'center' }}
    //       ml={{ base: '0', xs: 'auto' }}
    //       // spacing="0.5rem"
    //       justifyContent={{ base: 'center', lg: 'flex-start' }}
    //     >
    //       {isLoggedIn ? (
    //         <Button
    //           variant="outline"
    //           colorScheme="primary"
    //           width="inherit"
    //           buttonSize="sm"
    //           isLoading={loggingIn}
    //           onPress={async () => {
    //             setLoggingIn(true);
    //             await push('/account');
    //           }}
    //         >
    //           My Account
    //         </Button>
    //       ) : (
    //         <HStack spacing="1">
    //           <Button
    //             variant="ghost"
    //             display={{ base: 'flex', md: 'flex' }}
    //             colorScheme="primary"
    //             width="6rem"
    //             isLoading={loggingIn}
    //             onPress={async () => {
    //               setLoggingIn(true);
    //               login('/account');
    //             }}
    //           >
    //             Login
    //           </Button>
    //           <Button
    //             variant="solid"
    //             colorScheme="primary"
    //             width="6rem"
    //             isLoading={signingUp}
    //             display={{ base: 'flex', md: 'flex' }}
    //             onPress={async () => {
    //               // setSigningUp(true);
    //               // await signup(null, '/account');
    //               push('/signup')
    //             }}
    //           >
    //             Signup
    //           </Button>
    //           {/* <Button
    //             variant="solid"
    //             display={{ base: 'flex', md: 'none' }}
    //             colorScheme="primary"
    //             width="6rem"
    //             isLoading={loggingIn}
    //             onPress={async () => {
    //               setLoggingIn(true);
    //               login();
    //             }}
    //           >
    //             Login
    //           </Button> */}
    //         </HStack>
    //       )}
    //     </HStack>
    //   </Flex>
    // </Flex>
  );
};

export default LandingNavbar;