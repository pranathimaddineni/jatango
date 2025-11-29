import React, { FC, useState } from 'react';
import { Body2, Box, Button, Flex, FlexProps, FormControl, FormLabel, Heading6, Input, VStack } from '@jatango/design';
import Logo from '@/img/logo.svg';
import Facebook from '@/img/facebook.svg';
import Link from 'next/link';
import { useAuth } from '@/lib';
import { useForm } from 'react-hook-form';

const EMAIL_REGEX =
  /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?(\.[0-9A-Za-z]([0-9A-Za-z-]{0,61}[0-9A-Za-z])?)+/;

type LoginFormData = {
  email: string;
};

export type LoginFormProps = FlexProps & {
  returnTo?: string;
};

const LoginForm: FC<LoginFormProps> = ({ returnTo = '/account', ...props }) => {
  const [loggingInWithEmail, setLoggingInWithEmail] = useState<boolean>(false);
  const [loggingInWithFacebook, setLoggingInWithFacebook] = useState<boolean>(false);
  const { loginWithEmail, loginWithSocial, signup } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors: formErrors }
  } = useForm<LoginFormData>({
    reValidateMode: 'onChange',
    defaultValues: {
      email: ''
    }
  });

  return (
    <VStack spacing="4rem" alignItems="center" {...props}>
      <VStack spacing="0.5rem" width="100%" alignItems="center">
        <Link href="/">
          <Box width="100%" maxWidth="15rem">
            <Logo />
          </Box>
        </Link>
        <Heading6 color="secondary.500">Buy Live. Sell Live.</Heading6>
      </VStack>
      <VStack width="100%" alignItems="center">
        <Button
          width="100%"
          colorScheme="primary"
          variant="outline"
          borderRadius="xl"
          iconLeft={<Facebook />}
          isDisabled={loggingInWithEmail}
          isLoading={loggingInWithFacebook}
          onPress={async () => {
            setLoggingInWithFacebook(true);
            await loginWithSocial('Facebook', returnTo);
          }}
        >
          Continue with Facebook
        </Button>

        <Flex width="100%" alignItems="center">
          <Flex height="1px" flex="1" bg="gray.600" />
          <Body2 bold color="gray.600" mx="0.5rem">
            OR
          </Body2>
          <Flex height="1px" flex="1" bg="gray.600" />
        </Flex>
        <VStack
          width="100%"
          alignItems="center"
          as="form"
          onSubmit={handleSubmit(async ({ email }) => {
            setLoggingInWithEmail(true);
            await loginWithEmail(email, returnTo);
          })}
        >
          <FormControl width="100%">
            <FormLabel>Enter your email to continue</FormLabel>
            <Input
              colorScheme="primary"
              placeholder="Email address"
              isDisabled={loggingInWithEmail || loggingInWithFacebook}
              {...register('email', {
                required: true,
                pattern: EMAIL_REGEX
              })}
            />
          </FormControl>
          <Button
            width="100%"
            colorScheme="primary"
            variant="solid"
            borderRadius="xl"
            type="submit"
            isLoading={loggingInWithEmail}
            isDisabled={loggingInWithFacebook || Boolean(formErrors.email)}
          >
            Continue with email
          </Button>
          <Body2 textAlign="center">
            Don&apos;t have an account?{' '}
            <Box as="a" color="primary.500" cursor="pointer" onClick={() => signup(watch('email'), '/account')}>
              Sign up
            </Box>
          </Body2>
        </VStack>
      </VStack>
    </VStack>
  );
};

export default LoginForm;
