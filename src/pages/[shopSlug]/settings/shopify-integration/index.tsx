import React, { useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import RoutingLoaderLayout from '../../../../layouts/RoutingLoaderLayout';
import Header from '../../../../componentsV2/headers/Header';
import { useRouter } from 'next/router';
import { Stack } from '@mui/material';
import ShopifyIcon from '@/img/shopify.svg';
import { Heading, Paragraph } from '../../../../theme/text-variants';
import ContainedButton from '../../../../componentsV2/buttons/ContainedButton';
import Card from '../../../../components/cards/Card';
import OutlineButton from '../../../../componentsV2/buttons/OutlineButton';
import OpenInNewIcon from '@/img/open_in_new.svg';
import Tag from '../../../../componentsV2/Tag';
import CircleIcon from '@/img/circle.svg';
import { colorTokens } from '../../../../theme/color-tokens';

const theme = createTheme({});

const DisconnectedView = () => {
    return (
        <Stack pt="48px" alignItems="center" gap="24px">
            <Stack alignItems="center" gap="16px">
                <ShopifyIcon />
                <Heading size="md" fontWeight={"semibold"} textAlign="center">Would you like to connect a Shopify store?</Heading>
                <Paragraph size="sm" textAlign="center">Import your products and collect payments through your Shopify account.</Paragraph>
            </Stack>
            <ContainedButton fullWidth>Connect to Shopify</ContainedButton>
        </Stack>
    )
};

const ConnectedView = () => {
    return (
        <Stack alignItems="center" gap="24px" width="100%">
            <Card contentPadding='16px' fullWidth>
                <Stack width="100%" direction="row" gap="16px" justifyContent="space-between" alignItems="center">
                    <Stack gap="4px">
                        <Paragraph size="xs">Shopify Store</Paragraph>
                        <Paragraph size="sm" fontWeight="bold" color={colorTokens.textDefault}>Shopify Store Name</Paragraph>
                    </Stack>
                    <Stack gap="4px">
                        <Tag variant="success" label="Connected" size="md" icon={<CircleIcon />}/>
                        <Paragraph size="2xs">Last synced:</Paragraph>
                    </Stack>
                </Stack>
            </Card>
            <OutlineButton fullWidth startIcon={<OpenInNewIcon />}>Visit Shopify Store</OutlineButton>
        </Stack>
    )
}

const ShopifyIntegration = () => {
    const { push, query } = useRouter();
    const [storeConnected, setStoreConnected] = useState(true);

    return (
        <ThemeProvider theme={theme}>
            <RoutingLoaderLayout>
                <Header title="Shopify Integration" shadow onBack={() => push(`/${query?.shopSlug}/settings`)} />
                <Stack p="16px 24px">
                    {
                        storeConnected ?
                            <ConnectedView />
                            :
                            <DisconnectedView />
                    }
                </Stack>
            </RoutingLoaderLayout>
        </ThemeProvider>
    )
}

export default ShopifyIntegration