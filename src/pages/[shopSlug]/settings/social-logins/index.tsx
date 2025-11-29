import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ListItem from '../../../../componentsV2/lists/ListItem';
import Header from '../../../../componentsV2/headers/Header';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '../../../../layouts/RoutingLoaderLayout';
import FacebookIcon from '@/img/facebookvector.svg';
import YoutubeIcon from '@/img/youtubevector.svg';
import TiktokIcon from '@/img/tiktokvector.svg';
import { FC, useEffect, useState } from 'react';
// import { parse } from 'cookie';
// import { GetServerSideProps } from 'next/types';
import { useShopBySlug, useUpdateShop } from '../../../../api';

const theme = createTheme({});
type SocialPlatform = 'Facebook' | 'Youtube' | 'Tiktok';
type SocialStatus = 'link' | 'unlink' | 'relink';

const SocialLogins = () => {
  const { push, query } = useRouter();
  const { shop } = useShopBySlug(query?.shopSlug as string);
  const [updateShop, { error: updateShopError, loading: updatingShop }] = useUpdateShop();

  const [buttonLoading, setButtonLoading] = useState<Record<SocialPlatform, boolean>>({
    Facebook: false,
    Youtube: false,
    Tiktok: false
  });
  const [socialStatuses, setSocialStatuses] = useState<Record<SocialPlatform, SocialStatus>>({
    Facebook: 'link',
    Youtube: 'link',
    Tiktok: 'link'
  });

  const updateButtonLoading = (key: SocialPlatform, value: boolean) => {
    setButtonLoading((prev) => {
      return {
        ...prev,
        [key]: value
      };
    });
  };

  useEffect(() => {

    setSocialStatuses((prev) => {
      return {
        ...prev,
        Facebook: (shop?.fbPageAccessToken as string[])?.length > 0 ? 'unlink' : 'link',
      }
    })
  }, [shop])

  const handleSocialLogin = async (platform: SocialPlatform) => {
    // if (platform === 'Facebook' && (socialStatuses[platform] === 'link' || socialStatuses[platform] === 'relink')) {
    //     const redirectUri = `https://up-kite-commonly.ngrok-free.app/redirect`;
    //     const facebookAuthUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${process.env.NEXT_PUBLIC_FACEBOOK_APP_ID}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=email,public_profile`;
    //     window.location.href = facebookAuthUrl;
    // }
    if (platform === 'Facebook') {
      updateButtonLoading('Facebook', true);

      if (socialStatuses[platform] === 'link' || socialStatuses[platform] === 'relink') {
        const redirectUri = `${window.location.origin}/redirect/fb`;
        const facebookAuthUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${process.env.NEXT_PUBLIC_FACEBOOK_APP_ID}
&redirect_uri=${encodeURIComponent(redirectUri)}
&scope=public_profile,pages_manage_posts
&state=${encodeURIComponent(JSON.stringify({ shopId: shop?.id, returnPath: `/${query.shopSlug}/settings/social-logins` }))}`;

        window.location.href = facebookAuthUrl;
      } else {
        try {
          await updateShop({
            "shopId": shop?.id as string,
            "fbPageAccessToken": [],
            "fbPageId": []
          })


          if (!updatingShop) {
            updateButtonLoading('Facebook', false);
          }

          if (!updateShopError) {
            setSocialStatuses((prev) => {
              return {
                ...prev,
                Facebook: 'link',
              }
            })
          }
        } catch (error) {
          console.error('Error unlinking Facebook:', error);
          updateButtonLoading('Facebook', false);
        }
      }
    }
  };

  const cycleStatus = (platform: SocialPlatform) => {
    const statusCycle: Record<SocialStatus, SocialStatus> = {
      link: 'unlink',
      unlink: 'relink',
      relink: 'unlink'
    };

    setSocialStatuses((prev) => ({
      ...prev,
      [platform]: statusCycle[prev[platform]]
    }));
  };

  const socialOptions = [
    {
      items: [
        {
          icon: <FacebookIcon />,
          text: 'Facebook' as SocialPlatform,
          onClick: () => handleSocialLogin('Facebook')
        },
        {
          icon: <YoutubeIcon />,
          text: 'Youtube' as SocialPlatform,
          onClick: () => handleSocialLogin('Youtube')
        },
        {
          icon: <TiktokIcon />,
          text: 'Tiktok' as SocialPlatform,
          onClick: () => handleSocialLogin('Tiktok')
        }
      ]
    }
  ];

  return (
    <ThemeProvider theme={theme}>
      <RoutingLoaderLayout>
        <Header title="Social Logins" shadow onBack={() => push('/')} />
        <Stack >
          <List>
            {socialOptions.map((group) => (
              <Stack >
                {group.items.map((item) => (
                  <ListItem
                    key={item.text}
                    startIcon={item.icon}
                    size="small"
                    option={item.text}
                    variant="social"
                    disabled={item.text !== "Facebook"}
                    buttonText={socialStatuses[item.text]}
                    loading={buttonLoading[item.text]}
                    onClick={() => {
                      //   if (socialStatuses[item.text] !== 'unlink') {
                      //     item.onClick?.();
                      //   }
                      item.onClick?.();
                      cycleStatus(item.text);
                    }}
                  />
                ))}
              </Stack>
            ))}
          </List>
        </Stack>
      </RoutingLoaderLayout>
    </ThemeProvider>
  );
};

// export const getServerSideProps: GetServerSideProps = async ({ req }) => {
//   const cookies = parse(req.headers.cookie || '');
//   const fbPageTokens = cookies.fb_page_tokens ? JSON.parse(cookies.fb_page_tokens) : null;

//   return {
//     props: {
//       fbPageTokens,
//     },
//   };
// };

export default SocialLogins;