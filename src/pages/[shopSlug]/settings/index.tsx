
import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import { Overline } from '../../../theme/text-variants';
import { colors } from '../../../theme/colors';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Divider, styled } from '@mui/material';
import ListItem from '../../../componentsV2/lists/ListItem';
import Header from '../../../componentsV2/headers/Header';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '../../../layouts/RoutingLoaderLayout';

// Import icons
import Notifications from '@/img/notifications.svg';
import AlertOctagon from '@/img/alert-octagon.svg';
import CallSpecial from '@/img/call_[special].svg';
import LocationIcon from '@/img/location_on.svg';
import HandshakeIcon from '@/img/handshake.svg';
import ShareIcon from '@/img/sharesmall.svg';
import TagIcon from '@/img/tag.svg';

const theme = createTheme({});

const StoreSettings = () => {
  const { push, query } = useRouter();

  const settingsGroups = [
    {
      title: 'STORE',
      items: [
        { icon: <CallSpecial />, text: 'Contact Information', path: '' },
        { icon: <ShareIcon />, text: 'Social Logins', path: `/${query.shopSlug}/settings/social-logins` },
        { icon: <TagIcon />, text: 'Shopify Integration', path: `/${query.shopSlug}/settings/shopify-integration` },
        { icon: <HandshakeIcon />, text: 'Affiliate Program', path: '' }
      ]
    },
    {
      title: 'PREFERENCES',
      items: [{ icon: <Notifications />, text: 'Store Notifications', path: '' }]
    },
    {
      title: 'SHIPPING',
      items: [{ icon: <LocationIcon />, text: 'Ship From Address', path: '' }]
    },
    {
      title: 'SUPPORT',
      items: [{ icon: <AlertOctagon />, text: 'Report a Problem', path: '' }]
    }
  ];

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <Header title="Store Settings" shadow onBack={() => push(`/${query.shopSlug}`)} />
        <Stack pt={'16px'}>
          <List>
            {settingsGroups.map((group, index) => (
              <Stack key={group.title} spacing={1}>
                <Stack px={'16px'}>
                  <Overline size="md" color={colors.purple500}>
                    {group.title}
                  </Overline>
                </Stack>
                {group.items.map((item) => (
                  <ListItem
                    key={item.text}
                    startIcon={item.icon}
                    size="small"
                    option={item.text}
                    variant="link"
                    onClick={() => push(item.path)}
                  />
                ))}
                {index < settingsGroups.length - 1 && (
                  <DividerWrapper>
                    <Divider />
                  </DividerWrapper>
                )}{' '}
              </Stack>
            ))}
          </List>
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

export default StoreSettings;

const DividerWrapper = styled(Stack)`
  padding: 16px;
  padding-top: 0;
`;

