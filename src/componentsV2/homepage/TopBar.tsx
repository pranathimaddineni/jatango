import React, { FC, useEffect, useState } from 'react';
import { Paper, PaperProps, styled, Stack } from '@mui/material';
import { Heading } from '../../theme/text-variants';
import { useUser } from '@auth0/nextjs-auth0';
import { useGetUsersByEmail } from '../../api';
import LoadingOverlay from '../loading/LoadingOverlay';
import { useRouter } from 'next/router';
import { useShopBySlug } from '../../api';

import MenuIcon from '@/img/menu.svg';
import { colorTokens } from '../../theme/color-tokens';
import SideMenu from './sideMenu/SideMenu';
import { useRouteChange } from '../../lib/hooks/routing';

interface TopBarProps extends Omit<PaperProps, 'elevation'> {
  shadow?: boolean;
  title?: string;
}

export const TopBar: FC<TopBarProps> = ({ shadow, title, ...props }) => {
  const { push, query } = useRouter();
  const { user, isLoading } = useUser();
  const { data } = useGetUsersByEmail(user?.email as string);
  const { shop } = useShopBySlug(query?.shopSlug as string);
  const { routingStarted, longWaitTime } = useRouteChange();
  const profilePhotoUrl = data?.usersByEmail?.nodes?.[0].photoUrl ?? user?.picture;

  const [menuOpen, setMenuOpen] = useState(false);

  let profileContent = query?.shopSlug ? (
    <ProfileImage
      imageUrl={(shop?.shopCustomizations as any)?.[0]?.shopProfileImage?.originalSrc}
      onClick={() => {
        push(`/${query.shopSlug}`);
      }}
    />
  ) : (
    <ProfileImage
      imageUrl={profilePhotoUrl as string}
      onClick={() => {
        push('/account');
      }}
    />
  );

  useEffect(() => { 
    if (routingStarted) {
      setMenuOpen(false)
    }
  }, [routingStarted])


  return (
    <StyledTopBar shadow={shadow} {...props}>
      <SideMenu open={menuOpen} setOpen={setMenuOpen} />
      <LoadingOverlay open={isLoading} loadingText="Loading..." />
      <Stack direction="row" justifyContent="space-between">
        <Stack direction="row" gap="16px" alignItems="center">
          <MenuIcon height="24px" width="24px" onClick={() => setMenuOpen((prev) => !prev)} />
          <Heading size="md" color={colorTokens.textPrimary}>
            {title}
          </Heading>
        </Stack>
        <Stack direction="row" gap="8px" alignItems="center">
          {/* <NotificationsIcon height="24px" width="24px" /> */}
          {profileContent}
        </Stack>
      </Stack>
    </StyledTopBar>
  );
};

export default TopBar;

const StyledTopBar = styled(Paper)<TopBarProps>(() => ({
  padding: `8px 16px`
}));

const ProfileImage = styled(Stack)<{ imageUrl?: string }>(({ imageUrl }) => ({
  width: '32px',
  height: '32px',
  backgroundImage: `url("${imageUrl}")`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundColor: colorTokens.iconSubtle,
  borderRadius: '32px',

  ['& :hover']: {
    cursor: 'pointer !important'
  }
}));
