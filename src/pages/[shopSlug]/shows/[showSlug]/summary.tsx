import React from 'react';
import { Box, createTheme, Divider, List, Stack, styled, ThemeProvider } from '@mui/material';
import Header from '../../../../componentsV2/headers/Header';
import { Heading, Paragraph } from '../../../../theme/text-variants';
import { colors } from '../../../../theme/colors';
import { useRouter } from 'next/router';
import CalendarIcon from '@/img/calendar.svg';
import { colorTokens } from '../../../../theme/color-tokens';
import { useShowBySlug } from '../../../../api/shows';
import Tag from '../../../../componentsV2/Tag';
import ListItem from '../../../../componentsV2/lists/ListItem';
import PackageIcon from '@/img/package-icon.svg';
import UsersIcon from '@/img/users.svg';
import InventoryIcon from '@/img/inventory.svg';
import CongratulationsIcon from '@/img/congratulations.svg';
import ProgressSpinner from '../../../../components/ProgressSpinner';
import Avatar from '../../../../componentsV2/Avatar';
import { Show } from '../../../../api';
import RoutingLoaderLayout from '../../../../layouts/RoutingLoaderLayout';

const theme = createTheme({});

const Summary: React.FC = () => {
    const { query, push } = useRouter();

    const showSlug = query.showSlug as string;
    const shopSlug = query.shopSlug as string;
    const backUrl = `/${shopSlug}/shows/${showSlug}?uid=${query?.uid}`;

    const { show } = useShowBySlug(shopSlug, showSlug) as { show: Show | null };

    function formatTimestamp(timestamp: string): string {
        const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        const date = new Date(timestamp);

        const day = daysOfWeek[date.getUTCDay()];
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const dayOfMonth = String(date.getUTCDate()).padStart(2, '0');

        let hours = date.getUTCHours();
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        const isPM = hours >= 12;
        hours = hours % 12 || 12;

        const time = `${hours}:${minutes}${isPM ? 'pm' : 'am'}`;

        return `${day}, ${month}/${dayOfMonth}, ${time}`;
    }


    // Sales Numbers
    const grossSales = parseFloat(show?.totalSales.amount || "0").toFixed(2);
    const affiliateEarnings = parseFloat(show?.affiliateEarnings?.amount || "0").toFixed(2);
    const shippingCost = parseFloat(show?.shippingTotal?.amount || "0").toFixed(2);
    const taxesCollected = parseFloat(show?.salesTaxTotal?.amount || "0").toFixed(2);
    const jatangoFees = parseFloat(show?.jatangoFeesTotal?.amount || "0").toFixed(2);
    const processingFees = parseFloat(show?.processingFeesTotal?.amount || "0").toFixed(2);

    const netSales = parseFloat(grossSales) - (parseFloat(shippingCost) + parseFloat(taxesCollected) + parseFloat(jatangoFees) + parseFloat(processingFees));
    const netProfit = netSales - parseFloat(affiliateEarnings);

    const hostName = show?.shop?.shopUsers?.nodes?.[0]?.user?.name || '';
    const hostPic = show?.shop?.shopUsers?.nodes?.[0]?.user?.photoUrl || '';

    const numOfOrders = show?.shopOrders?.nodes?.length || 0;

    const shopOrderLineItems = show?.shopOrders?.nodes?.map((node) => node?.orderLineItems?.nodes);
    let numOfProductsSold = 0;
    shopOrderLineItems?.forEach((lineItemArray) => lineItemArray?.forEach((lineItem) => numOfProductsSold += lineItem?.quantity || 0));

    return (
        <RoutingLoaderLayout>
            <ThemeProvider theme={theme}>
                <Header title="After Show Summary" shadow onBack={() => push(backUrl)} />
                <Stack gap="16px" paddingX="24px">
                    {
                        show?.name ? (
                            <Stack padding="16px 0 0 0">
                                <Heading size="lg" color={colors.black}>
                                    {show?.name}
                                </Heading>
                                <Stack padding="8px 0px" gap="8px" direction="row">
                                    <CalendarIcon />
                                    <Paragraph size="md" color={colorTokens.textDefault}>
                                        {formatTimestamp(show?.createdAt || "")}
                                    </Paragraph>
                                </Stack>
                                <Stack direction="row" gap="8px" alignItems="center">
                                    <Tag size="xs" variant="accent" label="Host" />
                                    <Avatar src={hostPic} />
                                    <Paragraph size="sm" color={colors.black}>{hostName}</Paragraph>
                                </Stack>
                            </Stack>
                        )
                            :
                            <Stack alignItems="flex-start" paddingY="16px">
                                <ProgressSpinner size="48px" />
                            </Stack>
                    }
                    <SummaryCard>
                        <SalesSummaryCard direction="row" p="16px 24px 16px 16px" >
                            <Stack width="48px" height="48px">
                                <CongratulationsIcon />
                            </Stack>
                            <Stack flexGrow={1}>
                                <Stack gap="4px">
                                    <Stack paddingLeft="14px" gap="4px">
                                        {/* Gross Sales */}
                                        <SalesSummarySectionStack>
                                            <Paragraph size="sm" color={colorTokens.textDefault}>Gross Sales</Paragraph>
                                            <Paragraph size="md" fontWeight="bold" color={colorTokens.textDefault}>${grossSales}</Paragraph>
                                        </SalesSummarySectionStack>
                                        {/* Shipping Total */}
                                        <SalesSummarySectionStack>
                                            <Paragraph size="2xs" color={colorTokens.textDefault}>Shipping Total</Paragraph>
                                            <Paragraph size="xs" color={colorTokens.textDefault}>-${shippingCost}</Paragraph>
                                        </SalesSummarySectionStack>
                                        {/* Taxes Collected */}
                                        <SalesSummarySectionStack>
                                            <Paragraph size="2xs" color={colorTokens.textDefault}>Sales Tax</Paragraph>
                                            <Paragraph size="xs" color={colorTokens.textDefault}>-${taxesCollected}</Paragraph>
                                        </SalesSummarySectionStack>
                                        {/* Jatango Fees */}
                                        <SalesSummarySectionStack>
                                            <Paragraph size="2xs" color={colorTokens.textDefault}>Jatango Fees (5.5%)</Paragraph>
                                            <Paragraph size="xs" color={colorTokens.textDefault}>-${jatangoFees}</Paragraph>
                                        </SalesSummarySectionStack>
                                        {/* Processing Fee */}
                                        <SalesSummarySectionStack>
                                            <Paragraph size="2xs" color={colorTokens.textDefault}>Processing Fee (2.9%) +  <br /> 30¢ per Order</Paragraph>
                                            <Paragraph size="xs" color={colorTokens.textDefault}>-${processingFees}</Paragraph>
                                        </SalesSummarySectionStack>
                                    </Stack>
                                    <SalesSectionDivider />
                                    {
                                        affiliateEarnings !== "0.00" && (
                                            <>
                                                <Stack paddingLeft="14px" gap="4px">
                                                    {/* Net Sales */}
                                                    <SalesSummarySectionStack>
                                                        <Paragraph size="xs" color={colorTokens.textDefault}>Net Sales</Paragraph>
                                                        <Paragraph size="sm" color={colorTokens.textDefault}>${netSales.toFixed(2)}</Paragraph>
                                                    </SalesSummarySectionStack>
                                                </Stack>
                                                {/* Commission */}
                                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                                    <Stack width="142px">
                                                        <Paragraph size="sm" color={colorTokens.textPrimary} textAlign="right">{Math.round(show?.commission! * 100.0)}% Commission</Paragraph>
                                                    </Stack>
                                                    <Paragraph size="md" fontWeight="bold" color={colorTokens.textPrimary}>-${affiliateEarnings}</Paragraph>
                                                </Stack>
                                                <SalesSectionDivider />
                                            </>
                                        )
                                    }
                                    {/* Net Profit */}
                                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                                        <Stack width="142px">
                                            <Paragraph size="lg" textAlign="right">Your Net Profit</Paragraph>
                                        </Stack>
                                        <Paragraph size="xl" fontWeight="bold" color={colorTokens.textDefault}>${netProfit.toFixed(2)}</Paragraph>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </SalesSummaryCard>
                        <StyledList>
                            <ListItem size="small" startIcon={<InventoryIcon />} option={`${numOfOrders} Orders Placed`} variant="link" onClick={() => push(`/${query.shopSlug}/shows/${query.showSlug}/orders-placed`)} />
                            <ListDivider />
                            <ListItem size="small" startIcon={<PackageIcon />} option={`${numOfProductsSold} Products Sold`} variant="link" />
                        </StyledList>
                    </SummaryCard>
                </Stack>
            </ThemeProvider>
        </RoutingLoaderLayout>
    );
};

export default Summary;

const SummaryCard = styled(Box)(() => ({
    border: `1px solid ${colorTokens.borderSelected}`,
    borderRadius: '8px'
}));

const SalesSummaryCard = styled(Stack)(() => ({
    backgroundColor: colors.purple50,
    borderRadius: '8px',
    borderBottom: `1px solid ${colorTokens.borderDefault}`,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0
}));

const SalesSummarySectionStack = styled(Stack)(() => ({
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    // Targeting the first child
    "& > :first-child": {
        width: "128px",
        textAlign: "right"
    }
}));

const SalesSectionDivider = styled(Divider)(() => ({
    borderColor: colorTokens.borderDark
}))

const StyledList = styled(List)(() => ({
    padding: '0',
    borderTop: `1px solid ${colorTokens.borderSubtle}`,
    backgroundColor: colors.white,
    borderBottomLeftRadius: '8px',
    borderBottomRightRadius: '8px'
}));

const ListDivider = styled(Divider)(() => ({
    borderColor: colorTokens.borderSubtle
}));
